// <dreame-card>: the Lovelace card for a Dreame robot (Tasshack dreame-vacuum).
//
// Layout, top to bottom (each part can be hidden with `hide`):
//   header   tile-style: icon tinted by state, name, status line, battery
//   alerts   errors, warnings, maintenance, offline
//   status   chips: progress, area, time, room, station activity, drying
//   map      interactive map (vector from camera.*_map_data, or the image
//            of camera.*_map with calibration points as a fallback)
//   modes    whole home, rooms, zone, spot, go to
//   quick    cleaning settings in use right now (mode, suction, water...)
//   actions  start/pause/resume (by mode), stop, dock, locate
//   menu     opens the sheets: cleaning, rooms, station, maintenance,
//            settings, history
//
// Re-renders only when an entity of the robot, the registry, the language or
// the theme changes. Changes sent to the robot show at once (optimistic) and
// fall back to the real state after 5 s if it doesn't follow.

import { LitElement, html, nothing, type TemplateResult } from "lit";
import { cardStyles, menuStyles } from "./styles";
import { t as translate, type StringKey } from "./localize";
import { DOMAIN, displayChanged, entityLabel, firstDevice, floorOf, hasValue, isUsable, listRooms, resolve, RUNNING, type Resolved } from "./entities";
import { MapLoader } from "./map/loader";
import { buildImageMap, EMPTY_FEATURES, readCarpets, readFurniture, readMapFeatures, readObstacles, type Furniture, type ImageMap, type MapFeatures, type MapModel, type Obstacle } from "./map/model";
import { worldBox } from "./map/viewport";
import { MAX_ZONES, roomColor, type RoomInfo } from "./map/map-view";
import { numberInput, onKey, selectPill, wetnessBandKey } from "./controls";
import { HAS_POPOVER, Popover } from "./popover";
import { REMOTE_MOVES, RemoteController, type RemoteDir } from "./remote";
import { buildDebugInfo, downloadJson } from "./debug";
import { lockPage, onStripPointerDown, onStripPointerMove, onStripPointerUp, onStripScroll, unlockPage, updateFade, wheelToHorizontal } from "./scroll";
import { CONSUMABLES, consumablePart, maintenancePart, partText, uniqueParts } from "./consumables";
import {
  QUICK,
  SHEETS,
  cleaningSheet,
  historySheet,
  maintenanceSheet,
  remoteSheet,
  roomsSheet,
  settingsSheet,
  stationSheet,
  type SheetHost,
  type SheetName,
} from "./sheets";
import {
  buildScheduleSummary,
  defaultScheduleConfig,
  discoverAlarmEntity,
  discoverAlarmMotionBypass,
  discoverAlarmMotionSuspended,
  discoverScheduleEntity,
  discoverScheduleScript,
  nextScheduledRun,
  parseScheduleItem,
  scheduleSheet,
  sortSchedules,
  targetDescription,
  type RawTodoItem,
  type ScheduleConfig,
  type ScheduleEntry,
  type ScheduleHost,
} from "./schedule";
import { ALL_MODES, type CardConfig, type HassEntity, type HomeAssistant, type Mode, type Point, type Section, type Zone } from "./types";

declare const __VERSION__: string;
export const VERSION = typeof __VERSION__ !== "undefined" ? __VERSION__ : "dev";
export const CARD_TYPE = "frhome-dreame-card";
export const EDITOR_TYPE = "frhome-dreame-card-editor";
/** Where users report problems, with the bug report form preselected. */
export const ISSUE_URL = "https://github.com/FRHOME/dreame-vacuum-card/issues/new?template=bug_report.yml";

const HA_COLORS = new Set([
  "primary", "accent", "red", "pink", "purple", "deep-purple", "indigo", "blue", "light-blue", "cyan", "teal", "green",
  "light-green", "lime", "yellow", "amber", "orange", "deep-orange", "brown", "light-grey", "grey", "dark-grey", "blue-grey",
  "black", "white", "disabled",
]);
/** A Home Assistant color name becomes its theme variable; anything else is used as is. */
const colorVar = (c: string) => (HA_COLORS.has(c) ? `var(--${c}-color)` : c);

const MODE_ICONS: Record<Mode, string> = {
  all: "mdi:home-outline",
  rooms: "mdi:floor-plan",
  zone: "mdi:selection-drag",
  spot: "mdi:target",
  goto: "mdi:map-marker-outline",
};

const NO_ERROR = new Set(["no_error", "none", "0", ""]);
const IDLE = new Set(["idle", "completed", "complete", "off", "standby", "no_task", "not_performed", "drying_complete"]);
const TANK_OK = new Set(["installed", "enabled", "normal", "ok", "sufficient", "available", "idle"]);
const TANK_KEYS = ["sensor.clean_water_tank_status", "sensor.dirty_water_tank_status", "sensor.dust_bag_status", "sensor.detergent_status"];
const PENDING_MS = 5000;
/** One empty list for hidden layers, so the map sees the same value every render. */
const NONE: never[] = [];
/** Padding kept around the floor plan inside the unobstructed map canvas, in px. */
const MAP_INSET = 8;
const DEBOUNCE_MS = 700;

/** Battery icon for a level (0-100) and charging state, from the MDI set Home Assistant ships. */
function batteryIcon(level: number, charging: boolean): string {
  if (!Number.isFinite(level)) return "mdi:battery-unknown";
  const r = Math.round(level / 10) * 10;
  if (charging) return r >= 100 ? "mdi:battery-charging-100" : r <= 0 ? "mdi:battery-charging-outline" : `mdi:battery-charging-${r}`;
  return r >= 100 ? "mdi:battery" : r <= 0 ? "mdi:battery-outline" : `mdi:battery-${r}`;
}

interface Alert {
  type: "error" | "warning" | "info";
  icon: string;
  title: string;
  text?: string;
  entity?: string;
  action?: { label: string; run: () => void };
}

export class DreameCard extends LitElement implements SheetHost, ScheduleHost {
  static styles = [cardStyles, menuStyles];
  static properties = { layout: { reflect: true } };

  /** Set by Home Assistant to where the card is: "panel" when it is the only one of the page. */
  declare layout?: string;

  /** The visual editor. */
  static getConfigElement() {
    return document.createElement(EDITOR_TYPE);
  }

  /** Config for the card picker preview: the first robot of the integration. */
  static getStubConfig(hass: HomeAssistant) {
    const device = firstDevice(hass);
    return device ? { device_id: device } : {};
  }

  res: Resolved = { deviceName: "", global: new Map(), rooms: new Map(), all: [] };
  confirming?: string;
  expanded = new Set<string>();

  private _config?: CardConfig;
  private _hass?: HomeAssistant;
  private _mode: Mode = "all";
  private _selected: number[] = [];
  private _zones: Zone[] = [];
  private _point?: Point;
  /** Mode and targets before the last tap on the map, to take it back if it starts a double tap. */
  private _beforeTap?: { mode: Mode; selected: number[]; point?: Point };
  /** The floor the selection was made on (see floorOf). */
  private _floor?: string;
  private _repeats = 1;
  private _stainCleaning = false;
  private _pendingSequence?: { order: number[]; until: number };
  private _sheet?: SheetName;
  private _pending = new Map<string, { value: string; until: number }>();
  private _drafts = new Map<string, { value: number; timer: number }>();
  private _loader = new MapLoader(() => this.requestUpdate());
  private _image?: { url: string; width: number; height: number };
  private _imageLoading?: string;
  private _imageModel?: { key: HassEntity; image: object; model?: ImageMap };
  /** Option list of the select being changed. */
  private _options = new Popover(this, "select-menu");
  remoteDir?: RemoteDir;
  remoteFast = false;
  private _remote = new RemoteController(
    (move) => this._sendRemoteMove(move),
    400,
    (err) => this._handleRemoteError(err),
  );
  private _pendingExpiryTimer?: ReturnType<typeof setTimeout>;
  /** Photo and details of the obstacle tapped on the map. */
  private _obstaclePop = new Popover(this, "obstacle-pop", 240);
  private _extrasCache?: { key?: HassEntity; furniture: Furniture[]; carpets: number[][]; obstacles: Obstacle[]; features: MapFeatures };
  /** Room the order strip last scrolled to, so it scrolls again only when the robot moves on. */
  private _stripRoom?: string;
  /** Sheet shown at the last render, to react when the user switches to another one. */
  private _shownSheet?: SheetName;
  schedules: ScheduleEntry[] = [];
  schedulesLoading = false;
  scheduleSaving = false;
  scheduleDraft?: { uid?: string; enabled: boolean; config: ScheduleConfig };
  private _scheduleKey?: string;
  private _scheduleReq = 0;
  private _clockTimer?: ReturnType<typeof setInterval>;
  private _roomsCache?: { vacuum?: HassEntity; segments?: unknown; visKey: string; rooms: RoomInfo[] };

  // ---------------------------------------------------------------- config and hass

  /** Validates and stores the YAML config. */
  setConfig(config: CardConfig) {
    if (!config) throw new Error("Invalid configuration");
    if (config.modes && (!Array.isArray(config.modes) || config.modes.some((m) => !ALL_MODES.includes(m)))) {
      throw new Error(`modes must be a list of: ${ALL_MODES.join(", ")}`);
    }
    const targetChanged = !!this._config && (this._config.device_id !== config.device_id || this._config.entity !== config.entity);
    const schedChanged = !!this._config && this._config.schedule_entity !== config.schedule_entity;
    this._config = { ...config };
    this._mode = config.default_mode && ALL_MODES.includes(config.default_mode) ? config.default_mode : (config.modes?.[0] ?? "all");
    if (targetChanged) this._resetRobotState();
    if (schedChanged) this._scheduleKey = undefined;
    if (config.color) this.style.setProperty("--card-accent", colorVar(config.color));
    else this.style.removeProperty("--card-accent");
    if (this._hass) {
      this.res = resolve(this._hass, this._config);
      this._syncMap();
      this._syncSchedules(schedChanged);
    }
    this.requestUpdate();
  }

  /** Clears robot-specific UI state when the card is pointed at another device. */
  private _resetRobotState() {
    if (this.isConnected) {
      this._options.close();
      this._obstaclePop.close();
    }
    this._remoteHalt(false);
    this._sheet = undefined;
    this._shownSheet = undefined;
    this._stripRoom = undefined;
    this.confirming = undefined;
    this.expanded.clear();
    this._selected = [];
    this._zones = [];
    this._point = undefined;
    this._beforeTap = undefined;
    this._floor = undefined;
    this._repeats = 1;
    this._stainCleaning = false;
    this._pendingSequence = undefined;
    this._pending.clear();
    if (this._pendingExpiryTimer !== undefined) {
      clearTimeout(this._pendingExpiryTimer);
      this._pendingExpiryTimer = undefined;
    }
    for (const d of this._drafts.values()) window.clearTimeout(d.timer);
    this._drafts.clear();
    this._image = undefined;
    this._imageLoading = undefined;
    this._imageModel = undefined;
    this._extrasCache = undefined;
    this._roomsCache = undefined;
    this.schedules = [];
    this.schedulesLoading = false;
    this.scheduleSaving = false;
    this.scheduleDraft = undefined;
    this._scheduleKey = undefined;
    this._scheduleReq++;
    this._syncClockTimer();
    this._loader.reset();
  }

  /** Receives every state change of the instance; redraws only when the robot's data changed. */
  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    if (!old || old.entities !== hass.entities || old.devices !== hass.devices) this.res = resolve(hass, this._config);
    this._followFloor();
    this._dropSettledPending();
    this._syncMap();
    this._syncSchedules();
    if (!old || this._changed(old, hass)) this.requestUpdate();
  }

  /**
   * Rooms, zones and the point belong to one floor, and room ids repeat on every
   * floor: forget them when the robot's map changes, from the card or by itself.
   */
  private _followFloor() {
    const floor = floorOf(this.vacuum);
    if (floor === undefined) return;
    if (this._floor !== undefined && floor !== this._floor) this._clearSelection();
    this._floor = floor;
  }

  /**
   * Feeds the latest map URL and frame key to the loader (or image fallback). Only while the
   * card is on the page: Home Assistant keeps updating cards hidden by a visibility condition.
   */
  private _syncMap() {
    const hass = this._hass;
    if (!hass || !this._config || !this.isConnected) return;
    const mapData = this.st(this.eid("camera.map_data"));
    const picture: string | undefined = hasValue(mapData) ? mapData.attributes.entity_picture : undefined;
    const frame = this.mapCamera?.attributes.frame_id;
    const key = picture ? `${picture}#${frame ?? mapData?.last_updated ?? ""}` : undefined;
    const v = this.vacuum;
    const area = Number(this.st(this.eid("sensor.cleaned_area"))?.state);
    const keepPath = !!v && RUNNING.has(v.state) && Number.isFinite(area) && area > 0;
    this._loader.update(hass, picture, key, keepPath);
    if (this._usesImage()) this._loadImage();
  }

  private _onVisibility = () => {
    if (document.visibilityState === "visible") this._syncMap();
  };

  /** Resumes map updates when the card is attached or the tab returns to the foreground. */
  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this._onVisibility);
    window.addEventListener("resize", this._measureScreen);
    this._syncMap();
    this._syncSchedules();
  }

  /** The last hass object received. */
  get hass(): HomeAssistant {
    return this._hass!;
  }

  /** True when something the card shows differs between two hass objects. */
  private _changed(old: HomeAssistant, hass: HomeAssistant): boolean {
    if (displayChanged(old, hass) || old.themes !== hass.themes) return true;
    const extra = [this.scheduleEntity, this.alarmMotionBypassEntity, this.alarmEntity, this.alarmMotionSuspendedEntity];
    if (extra.some((id) => !!id && old.states[id] !== hass.states[id])) return true;
    return this.res.all.some((id) => old.states[id] !== hass.states[id]) || (!!this.res.vacuum && old.states[this.res.vacuum] !== hass.states[this.res.vacuum]);
  }

  /** Stops map downloads and pending number changes when the card leaves the page. */
  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this._onVisibility);
    window.removeEventListener("resize", this._measureScreen);
    if (this._clockTimer !== undefined) {
      clearInterval(this._clockTimer);
      this._clockTimer = undefined;
    }
    // Out of the page the sheet would lose its place on top: close it
    if (this._sheet) this._closeSheet();
    unlockPage(this);
    this._remoteHalt(true);
    this._loader.dispose();
    this._imageLoading = undefined;
    for (const d of this._drafts.values()) window.clearTimeout(d.timer);
    this._drafts.clear();
    this._pending.clear();
    if (this._pendingExpiryTimer !== undefined) {
      clearTimeout(this._pendingExpiryTimer);
      this._pendingExpiryTimer = undefined;
    }
  }

  /**
   * In a panel view, the height from the card's top to the bottom of the window, for the wide
   * layout (see styles.ts). Measured, because the header above can be hidden (kiosk mode).
   */
  private _measureScreen = () => {
    this.renderRoot?.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(updateFade);
    if (this.layout !== "panel") return;
    const height = Math.round(window.innerHeight - this.getBoundingClientRect().top - window.scrollY);
    this.style.setProperty("--screen-height", `${height}px`);
  };

  /** Masonry height in rows of about 50 px. */
  getCardSize() {
    return 9;
  }

  /** Sections grid: full width by default, half at least. */
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  // ---------------------------------------------------------------- host API (rows and sheets)

  /** Card string in the user's language. */
  t(key: StringKey, vars?: Record<string, string | number>) {
    return translate(this._hass, key, vars);
  }

  /** State object of an entity id. */
  st(id?: string): HassEntity | undefined {
    return id ? this._hass?.states[id] : undefined;
  }

  /** Robot-wide entity id for "domain.translation_key". */
  eid(key: string): string | undefined {
    return this.res.global.get(key);
  }

  /** Per-room entity id for "domain.translation_key". */
  roomEntity(roomId: number, key: string): string | undefined {
    return this.res.rooms.get(roomId)?.get(key);
  }

  /** The vacuum entity's state. */
  get vacuum(): HassEntity | undefined {
    return this.st(this.res.vacuum);
  }

  /** The camera with the rendered map (calibration, history and obstacle pictures). */
  get mapCamera(): HassEntity | undefined {
    return this.st(this.eid("camera.map"));
  }

  /** Value to show: a debounced number, a value just sent, or the state. */
  value(id: string): string | undefined {
    const draft = this._drafts.get(id);
    if (draft) return String(draft.value);
    const p = this._pending.get(id);
    if (p && p.until > Date.now()) return p.value;
    return this.st(id)?.state;
  }

  /** Entity name without the robot (and room) name. */
  label(id: string, roomName?: string): string {
    return entityLabel(this.st(id), this.res.deviceName, roomName);
  }

  /** State or option translated by Home Assistant, with the raw value as fallback. */
  fmt(st: HassEntity, state?: string): string {
    try {
      return this._hass?.formatEntityState?.(st, state) ?? state ?? st.state;
    } catch {
      return state ?? st.state;
    }
  }

  /** select.select_option, shown at once. */
  setOption(id: string, option: string) {
    this._optimistic(id, option);
    this._call("select", "select_option", { entity_id: id, option });
  }

  /** switch.turn_on / turn_off, shown at once. */
  setSwitch(id: string, on: boolean) {
    this._optimistic(id, on ? "on" : "off");
    this._call("switch", on ? "turn_on" : "turn_off", { entity_id: id });
  }

  /** Shows the new number at once and sends one call when the taps stop. */
  stepNumber(id: string, value: number) {
    const old = this._drafts.get(id);
    if (old) window.clearTimeout(old.timer);
    const timer = window.setTimeout(() => {
      this._drafts.delete(id);
      this._optimistic(id, String(value));
      this._call("number", "set_value", { entity_id: id, value });
    }, DEBOUNCE_MS);
    this._drafts.set(id, { value, timer });
    this.requestUpdate();
  }

  /** button.press */
  press(id: string) {
    this._call("button", "press", { entity_id: id });
  }

  /** time.set_value with "HH:MM:SS". */
  setTime(id: string, value: string) {
    this._optimistic(id, value);
    this._call("time", "set_value", { entity_id: id, time: value });
  }

  /** Opens Home Assistant's more-info dialog of the entity. */
  moreInfo(id: string) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  /** Marks the button waiting for confirmation (undefined clears it). */
  confirm(id: string | undefined) {
    this.confirming = id;
    this.requestUpdate();
  }

  /** Opens or closes an expandable item (room, history run). */
  toggleExpanded(key: string) {
    if (this.expanded.has(key)) this.expanded.delete(key);
    else this.expanded.add(key);
    this.requestUpdate();
  }

  /** Opens the option menu of a select, or closes it when it is already open for that select. */
  openMenu(id: string, anchor: HTMLElement, keyboard: boolean) {
    this._options.open(id, anchor, keyboard);
  }

  /** Entity id of the select whose option list is open. */
  get menuFor(): string | undefined {
    return this._options.key;
  }

  /** Starts moving in a direction, repeating the move until remoteStop(). */
  remoteStart(dir: RemoteDir) {
    if (this.remoteDir === dir) return;
    this.remoteDir = dir;
    this._remote.start(() => REMOTE_MOVES[dir](this.remoteFast));
    this.requestUpdate();
  }

  /** Stops the robot (one last move of zero), serialised after any in-flight move. */
  remoteStop() {
    this._remoteHalt(true);
  }

  setRemoteFast(fast: boolean) {
    this.remoteFast = fast;
    this.requestUpdate();
  }

  /** vacuum.return_to_base */
  dock() {
    this._call("vacuum", "return_to_base", { entity_id: this.res.vacuum });
  }

  /** vacuum.locate */
  locate() {
    this._call("vacuum", "locate", { entity_id: this.res.vacuum });
  }

  /** True when the remote control move service is available. */
  get canRemote(): boolean {
    return !!this._hass?.services?.[DOMAIN]?.vacuum_remote_control_move_step;
  }

  /** Opens the remote control sheet. */
  openRemote() {
    this._openSheet("remote");
  }

  /** Ends the repeat; `send` adds a stop command when the robot was moving. */
  private _remoteHalt(send: boolean) {
    const active = !!this.remoteDir;
    this.remoteDir = undefined;
    this._remote.stop(send && active);
    if (active) this.requestUpdate();
  }

  /** Sends one remote move step; errors are handled by RemoteController. */
  private _sendRemoteMove(move: { rotation: number; velocity: number }) {
    const hass = this._hass;
    if (!hass) return Promise.reject(new Error("Home Assistant is unavailable"));
    return hass.callService(DOMAIN, "vacuum_remote_control_move_step", { entity_id: this.res.vacuum, ...move });
  }

  /** Stops the repeat on a failure and shows one toast, not one per step. */
  private _handleRemoteError(err: unknown) {
    this._remote.stop(false);
    const msg = err instanceof Error ? err.message : String(err);
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg }) }, bubbles: true, composed: true }));
    if (this.remoteDir) {
      this.remoteDir = undefined;
      this.requestUpdate();
    }
  }

  /** The card's version, for the About group. */
  get version(): string {
    return VERSION;
  }

  get issueUrl(): string {
    return ISSUE_URL;
  }

  /** The clipboard is only there in a secure context (https or localhost). */
  get canCopy(): boolean {
    return !!navigator.clipboard?.writeText;
  }

  /** Debug info for a bug report: versions, robot, entities, map (see debug.ts). */
  private _debugInfo() {
    return buildDebugInfo(
      this._hass!,
      this._config!,
      this.res,
      VERSION,
      {
        mapData: this.eid("camera.map_data"),
        mapCamera: this.eid("camera.map"),
        loaded: !!this._loader.map,
        loading: this._loader.loading,
        error: this._loader.error,
        model: this._model(),
        usesImage: this._usesImage(),
      },
      this.getBoundingClientRect().width,
    );
  }

  /** Saves the debug info as dreame-vacuum-card-debug-<date>.json. */
  downloadDebug() {
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    downloadJson(this._debugInfo(), `dreame-vacuum-card-debug-${stamp}.json`);
  }

  /** Copies the debug info, for apps where downloads don't work; a toast confirms. */
  async copyDebug() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(), null, 2));
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("about.copied") }, bubbles: true, composed: true }));
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** Runs one of the robot's shortcuts. */
  startShortcut(id: number) {
    this._call(DOMAIN, "vacuum_start_shortcut", { entity_id: this.res.vacuum, shortcut_id: id });
  }

  /** True when the integration exposes the cleaning-sequence service. */
  get canReorderRooms(): boolean {
    return !!this._hass?.services?.[DOMAIN]?.vacuum_set_cleaning_sequence && !!this.res.vacuum;
  }

  /** Current room cleaning sequence (optimistic reorder, else robot attribute). */
  get cleaningOrder(): number[] {
    if (this._pendingSequence && this._pendingSequence.until > Date.now()) return this._pendingSequence.order;
    const seq = this.vacuum?.attributes.cleaning_sequence;
    return Array.isArray(seq) ? seq.map(Number).filter(Number.isFinite) : [];
  }

  /** Updates the robot's room cleaning sequence in one service call. */
  setCleaningSequence(sequence: number[]) {
    if (!this.res.vacuum || !sequence.length) return;
    this._pendingSequence = { order: [...sequence], until: Date.now() + PENDING_MS };
    this._schedulePendingExpiry();
    this.requestUpdate();
    this._call(DOMAIN, "vacuum_set_cleaning_sequence", { entity_id: this.res.vacuum, cleaning_sequence: sequence });
  }

  /** True when the integration exposes obstacle ignore toggling. */
  get canIgnoreObstacle(): boolean {
    return !!this._hass?.services?.[DOMAIN]?.vacuum_set_obstacle_ignore && !!this.res.vacuum;
  }

  /** Marks or unmarks an obstacle as ignored so the robot cleans over it or avoids it. */
  setObstacleIgnore(x: number, y: number, ignored: boolean) {
    if (!this.res.vacuum) return;
    this._call(DOMAIN, "vacuum_set_obstacle_ignore", { entity_id: this.res.vacuum, x, y, obstacle_ignored: ignored });
  }

  /** True when map recovery snapshots can be restored. */
  get canRestoreMap(): boolean {
    return !!this._hass?.services?.[DOMAIN]?.vacuum_restore_map && !!this.res.vacuum;
  }

  /** Restores a map backup snapshot. */
  restoreMap(mapId: number, recoveryIndex: number) {
    if (!this.res.vacuum) return;
    this._call(DOMAIN, "vacuum_restore_map", { entity_id: this.res.vacuum, map_id: mapId, recovery_map_index: recoveryIndex });
  }

  /** Switches the robot's active floor map (prefers select.selected_map, falls back to vacuum_select_map). */
  selectFloor(name: string, mapId?: number) {
    const id = this.eid("select.selected_map");
    const st = this.st(id);
    const options: string[] = st?.attributes.options ?? [];
    if (id && isUsable(st) && options.includes(name)) {
      this.setOption(id, name);
    } else if (this.res.vacuum && mapId !== undefined) {
      this._call(DOMAIN, "vacuum_select_map", { entity_id: this.res.vacuum, map_id: mapId });
    }
  }

  // ---------------------------------------------------------------- scheduler

  get scheduleEntity(): string | undefined {
    return this._hass ? discoverScheduleEntity(this._hass, this._config?.schedule_entity) : undefined;
  }

  get scheduleScript(): string | undefined {
    return this._hass ? discoverScheduleScript(this._hass, this._config?.schedule_script) : undefined;
  }

  get alarmEntity(): string | undefined {
    return this._hass ? discoverAlarmEntity(this._hass, this._config?.alarm_entity) : undefined;
  }

  get hasScheduler(): boolean {
    return !!this.scheduleEntity;
  }

  get alarmMotionBypassEntity(): string | undefined {
    return this._hass ? discoverAlarmMotionBypass(this._hass, this._config?.alarm_motion_bypass_entity) : undefined;
  }

  get alarmMotionSuspendedEntity(): string | undefined {
    return this._hass ? discoverAlarmMotionSuspended(this._hass) : undefined;
  }

  /** Refreshes the next-run pill once a minute while enabled schedules exist. */
  private _syncClockTimer() {
    const need = this.isConnected && this.schedules.some((s) => s.enabled);
    if (need && this._clockTimer === undefined) {
      this._clockTimer = setInterval(() => this.requestUpdate(), 60_000);
    } else if (!need && this._clockTimer !== undefined) {
      clearInterval(this._clockTimer);
      this._clockTimer = undefined;
    }
  }

  private _syncSchedules(force = false) {
    const hass = this._hass;
    const entity = this.scheduleEntity;
    if (!hass || !entity || !this.isConnected) return;
    const st = hass.states[entity];
    const key = `${entity}#${st?.state ?? ""}#${st?.last_updated ?? ""}`;
    if (!force && key === this._scheduleKey) return;
    this._scheduleKey = key;
    void this._loadSchedules(entity);
  }

  private async _loadSchedules(entity: string) {
    const hass = this._hass;
    if (!hass) return;
    const req = ++this._scheduleReq;
    this.schedulesLoading = true;
    this.requestUpdate();
    try {
      const res = await hass.callWS<{ items?: RawTodoItem[] }>({ type: "todo/item/list", entity_id: entity });
      if (req !== this._scheduleReq) return;
      const floor = String(this.vacuum?.attributes.selected_map ?? "");
      const parsed = (res?.items ?? [])
        .map((it) => parseScheduleItem(it, floor))
        .filter((e): e is ScheduleEntry => !!e);
      this.schedules = sortSchedules(parsed);
      this._syncClockTimer();
    } catch {
      // Keep last known schedules on transient WS error
    } finally {
      if (req === this._scheduleReq) {
        this.schedulesLoading = false;
        this.requestUpdate();
      }
    }
  }

  startNewSchedule() {
    const floor = String(this.vacuum?.attributes.selected_map ?? "");
    this.scheduleDraft = { enabled: true, config: defaultScheduleConfig(floor) };
    this.confirming = undefined;
    this.requestUpdate();
  }

  editSchedule(entry: ScheduleEntry) {
    this.scheduleDraft = {
      uid: entry.uid,
      enabled: entry.enabled,
      config: { ...entry.config, days: [...entry.config.days], rooms: [...entry.config.rooms] },
    };
    this.confirming = undefined;
    this.requestUpdate();
  }

  cancelScheduleEdit() {
    this.scheduleDraft = undefined;
    this.confirming = undefined;
    this.requestUpdate();
  }

  updateScheduleDraft(patch: Partial<ScheduleConfig>) {
    if (!this.scheduleDraft) return;
    this.scheduleDraft = {
      ...this.scheduleDraft,
      config: { ...this.scheduleDraft.config, ...patch },
    };
    this.requestUpdate();
  }

  async saveScheduleDraft() {
    const entity = this.scheduleEntity;
    const draft = this.scheduleDraft;
    const hass = this._hass;
    if (!entity || !draft || !hass || this.scheduleSaving) return;
    this.scheduleSaving = true;
    this.requestUpdate();
    const fallbackFloor = String(this.vacuum?.attributes.selected_map ?? "");
    const cfg: ScheduleConfig = { ...draft.config, floor: draft.config.floor || fallbackFloor };
    const t = (k: StringKey, v?: Record<string, string | number>) => this.t(k, v);
    const summary = buildScheduleSummary(cfg, targetDescription(cfg, this.vacuum, t), t);
    const description = JSON.stringify(cfg);
    try {
      if (draft.uid) {
        await hass.callService(
          "todo",
          "update_item",
          {
            item: draft.uid,
            rename: summary,
            status: draft.enabled ? "needs_action" : "completed",
            description,
          },
          { entity_id: entity },
        );
      } else {
        await hass.callService("todo", "add_item", { item: summary, description }, { entity_id: entity });
      }
      this.scheduleDraft = undefined;
      this.confirming = undefined;
      await this._loadSchedules(entity);
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    } finally {
      this.scheduleSaving = false;
      this.requestUpdate();
    }
  }

  async toggleSchedule(entry: ScheduleEntry) {
    const entity = this.scheduleEntity;
    const hass = this._hass;
    if (!entity || !hass) return;
    const nextEnabled = !entry.enabled;
    // Optimistic update
    this.schedules = sortSchedules(this.schedules.map((s) => (s.uid === entry.uid ? { ...s, enabled: nextEnabled } : s)));
    this.requestUpdate();
    try {
      await hass.callService(
        "todo",
        "update_item",
        { item: entry.uid, status: nextEnabled ? "needs_action" : "completed" },
        { entity_id: entity },
      );
      await this._loadSchedules(entity);
    } catch (err: any) {
      await this._loadSchedules(entity);
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  async deleteSchedule(entry: ScheduleEntry) {
    const entity = this.scheduleEntity;
    const hass = this._hass;
    if (!entity || !hass) return;
    try {
      await hass.callService("todo", "remove_item", { item: entry.uid }, { entity_id: entity });
      this.scheduleDraft = undefined;
      this.confirming = undefined;
      await this._loadSchedules(entity);
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** Toggles any boolean entity (switch or input_boolean) using its own domain. */
  toggleSwitch(id: string) {
    const cur = this.value(id) === "on";
    const next = !cur;
    const domain = id.split(".")[0] || "switch";
    this._optimistic(id, next ? "on" : "off");
    this._call(domain, next ? "turn_on" : "turn_off", { entity_id: id });
  }

  async testSchedule(cfg: ScheduleConfig) {
    const scriptId = this.scheduleScript;
    const hass = this._hass;
    if (!scriptId || !hass) return;
    const scriptName = scriptId.replace(/^script\./, "");
    try {
      await hass.callService("script", scriptName, { schedule: cfg, force_test: true });
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("schedule.test_sent") }, bubbles: true, composed: true }));
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** True when temporary map save/discard services exist. */
  get canManageTempMap(): boolean {
    const svcs = this._hass?.services?.[DOMAIN];
    return !!this.res.vacuum && !!(svcs?.vacuum_save_temporary_map && svcs?.vacuum_discard_temporary_map);
  }

  saveTemporaryMap() {
    if (!this.res.vacuum) return;
    this._call(DOMAIN, "vacuum_save_temporary_map", { entity_id: this.res.vacuum });
  }

  discardTemporaryMap() {
    if (!this.res.vacuum) return;
    this._call(DOMAIN, "vacuum_discard_temporary_map", { entity_id: this.res.vacuum });
  }

  /** Date and time in the user's language, 12/24 h preference and time zone. */
  formatDate(ts: number): string {
    const h = this._hass;
    if (!h || !Number.isFinite(ts)) return "";
    const loc = h.locale ?? { language: h.language };
    const hour12 = loc.time_format === "12" ? true : loc.time_format === "24" ? false : undefined;
    const timeZone = loc.time_zone === "server" ? h.config?.time_zone : undefined;
    try {
      return new Intl.DateTimeFormat(loc.language || h.language, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12, timeZone }).format(new Date(ts * 1000));
    } catch {
      return new Date(ts * 1000).toLocaleString();
    }
  }

  // ---------------------------------------------------------------- services

  /** Calls a service; failures go to Home Assistant's toast. */
  private async _call(domain: string, service: string, data: Record<string, unknown>) {
    try {
      await this._hass?.callService(domain, service, data);
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: this.t("error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** Remembers a value sent to the robot until its state follows or 5 s pass. */
  private _optimistic(id: string, value: string) {
    this._pending.set(id, { value, until: Date.now() + PENDING_MS });
    this._schedulePendingExpiry();
    this.requestUpdate();
  }

  private _schedulePendingExpiry() {
    if (this._pendingExpiryTimer !== undefined) clearTimeout(this._pendingExpiryTimer);
    const times = [...this._pending.values()].map((p) => p.until);
    if (this._pendingSequence) times.push(this._pendingSequence.until);
    if (!times.length) {
      this._pendingExpiryTimer = undefined;
      return;
    }
    const next = Math.min(...times);
    this._pendingExpiryTimer = setTimeout(() => {
      this._pendingExpiryTimer = undefined;
      this._dropSettledPending();
      this.requestUpdate();
    }, Math.max(0, next - Date.now() + 1));
  }

  /** Drops pending values the state has reached, or that timed out. */
  private _dropSettledPending() {
    const now = Date.now();
    for (const [id, p] of this._pending) if (p.until <= now || this.st(id)?.state === p.value) this._pending.delete(id);
    if (this._pendingSequence) {
      const seq = this.vacuum?.attributes.cleaning_sequence;
      const matched = Array.isArray(seq) && seq.length === this._pendingSequence.order.length && seq.every((v: unknown, i: number) => Number(v) === this._pendingSequence!.order[i]);
      if (this._pendingSequence.until <= now || matched) this._pendingSequence = undefined;
    }
    this._schedulePendingExpiry();
  }

  // ---------------------------------------------------------------- modes and selection

  /** Modes offered: the configured ones, without the map-only ones when there is no map. */
  private _modes(): Mode[] {
    const wanted = this._config?.modes?.length ? this._config.modes : ALL_MODES;
    const hasMap = !!this._model();
    return wanted.filter((m) => hasMap || m === "all" || m === "rooms");
  }

  /** The mode in effect: the chosen one, or the first offered while the map it needs is missing. */
  get mode(): Mode {
    const modes = this._modes();
    return modes.includes(this._mode) ? this._mode : modes[0] ?? "all";
  }

  /** Switches mode; a picked point only makes sense in spot and go to. */
  private _setMode(mode: Mode) {
    this._mode = mode;
    if (mode !== "spot" && mode !== "goto") this._point = undefined;
    this.requestUpdate();
  }

  /** Active cleaning queue (room segment ids) reported by the robot while running. */
  private _activeSegments(): number[] {
    const v = this.vacuum;
    if (!v || !RUNNING.has(v.state)) return [];
    const list = v.attributes.active_segments;
    return Array.isArray(list) ? list.map(Number).filter(Number.isFinite) : [];
  }

  /** Completed room segment ids in the current run. */
  private _completedSegments(): number[] {
    const v = this.vacuum;
    if (!v || !RUNNING.has(v.state)) return [];
    const list = v.attributes.completed_segments;
    return Array.isArray(list) ? list.map(Number).filter(Number.isFinite) : [];
  }

  /** Remaining uncompleted rooms in the current run (active_segments minus completed_segments). */
  private _remainingSegments(): number[] {
    const done = new Set(this._completedSegments());
    return this._activeSegments().filter((id) => !done.has(id));
  }

  /** Skips the room currently being cleaned by sending the remaining active segments. */
  private _skipCurrentRoom() {
    const v = this.vacuum;
    if (!v || !this.res.vacuum) return;
    const cur = Number(v.attributes.current_segment);
    const rest = this._remainingSegments().filter((id) => id !== cur);
    if (!rest.length) return;
    this._call(DOMAIN, "vacuum_clean_segment", { entity_id: this.res.vacuum, segments: rest, repeats: this._repeats });
  }

  /** Room tap on the map or on a chip: toggles it; while running, pre-seeds from the active queue so rooms can be added or excluded live. */
  private _toggleRoom(id: number) {
    if (this.mode !== "rooms") {
      if (!this._modes().includes("rooms")) return;
      this._mode = "rooms";
      this._selected = [];
    }
    const v = this.vacuum;
    if (v && RUNNING.has(v.state) && this._selected.length === 0) {
      const rem = this._remainingSegments();
      if (rem.length) {
        this._selected = rem.includes(id) ? rem.filter((r) => r !== id) : [...rem, id];
        this.requestUpdate();
        return;
      }
    }
    this._selected = this._selected.includes(id) ? this._selected.filter((r) => r !== id) : [...this._selected, id];
    this.requestUpdate();
  }

  /** Room or point tapped on the map: remembers what was picked before it. */
  private _onMapTap(pick: () => void) {
    this._beforeTap = { mode: this._mode, selected: this._selected, point: this._point };
    pick();
    this.requestUpdate();
  }

  /** The last tap on the map was half of a double tap (zoom): puts mode and targets back. */
  private _undoMapTap() {
    if (!this._beforeTap) return;
    const { mode, selected, point } = this._beforeTap;
    this._beforeTap = undefined;
    this._mode = mode;
    this._selected = selected;
    this._point = point;
    this.requestUpdate();
  }

  /** Forgets picked rooms, zones and point. */
  private _clearSelection() {
    this._selected = [];
    this._zones = [];
    this._point = undefined;
    this._beforeTap = undefined;
    this._stainCleaning = false;
    this.requestUpdate();
  }

  /** Rooms of the selected map, with name, icon and visibility (memoized to avoid redundant map re-renders). */
  get rooms(): RoomInfo[] {
    const vac = this.vacuum;
    const segs = this._loader.map?.segments;
    let visKey = "";
    for (const [id, map] of this.res.rooms) {
      const visId = map.get("select.visibility");
      if (visId) visKey += `${id}:${this._hass?.states[visId]?.state ?? ""};`;
    }
    if (this._roomsCache && this._roomsCache.vacuum === vac && this._roomsCache.segments === segs && this._roomsCache.visKey === visKey) {
      return this._roomsCache.rooms;
    }
    const fallback = segs?.map((s) => ({ id: s.id, name: s.name ?? `#${s.id}` }));
    const rooms = listRooms(this._hass!, this.res, fallback);
    this._roomsCache = { vacuum: vac, segments: segs, visKey, rooms };
    return rooms;
  }

  // ---------------------------------------------------------------- map model

  /** True when the card should use the camera image (no usable vector map). */
  private _usesImage(): boolean {
    if (this._loader.map) return false;
    const mapData = this.st(this.eid("camera.map_data"));
    return !hasValue(mapData) || (!!this._loader.error && !this._loader.loading);
  }

  /** Loads the camera image to learn its size (needed for the calibration). */
  private _loadImage() {
    const cam = this.mapCamera;
    const url: string | undefined = hasValue(cam) ? cam.attributes.entity_picture : undefined;
    if (!url || url === this._image?.url || url === this._imageLoading) return;
    if (!Array.isArray(cam?.attributes.calibration_points)) return;
    this._imageLoading = url;
    const img = new Image();
    img.onload = () => {
      if (this._imageLoading !== url) return;
      this._image = { url, width: img.naturalWidth, height: img.naturalHeight };
      this._imageLoading = undefined;
      this.requestUpdate();
    };
    img.onerror = () => {
      if (this._imageLoading === url) this._imageLoading = undefined;
      this.requestUpdate();
    };
    img.src = this._hass?.hassUrl ? this._hass.hassUrl(url) : url;
  }

  /** The map to draw, if any. */
  private _model(): MapModel | undefined {
    if (this._loader.map) return this._loader.map;
    if (!this._usesImage() || !this._image) return undefined;
    const cam = this.mapCamera;
    if (!cam) return undefined;
    if (this._imageModel?.key !== cam || this._imageModel.image !== this._image) {
      this._imageModel = { key: cam, image: this._image, model: buildImageMap(cam.attributes, this._image.url, this._image.width, this._image.height) };
    }
    return this._imageModel.model;
  }

  // ---------------------------------------------------------------- primary action

  /** True when the robot supports water stain cleaning and is not in vacuum-only mode. */
  private _canStainClean(): boolean {
    const v = this.vacuum;
    if (!v) return false;
    const caps: unknown = v.attributes.capabilities;
    const hasCap = Array.isArray(caps) && (caps.includes("mopping_settings") || caps.includes("self_wash_base"));
    if (!hasCap) return false;
    const modeId = this.eid("select.cleaning_mode");
    const mode = modeId ? (this.value(modeId) ?? this.st(modeId)?.state) : undefined;
    return mode !== "sweeping";
  }

  /** Secondary live action when the user selects rooms, a zone or a spot while a run is already under way. */
  private _liveRunAction(): { label: string; icon: string; run: () => void } | undefined {
    const v = this.vacuum;
    const entity_id = this.res.vacuum;
    if (!v || !entity_id || !RUNNING.has(v.state)) return undefined;
    const repeats = this._repeats;
    const stain = this._stainCleaning && this._canStainClean() ? { water_stain_cleaning: true } : {};
    if (this.mode === "rooms" && this._selected.length) {
      const n = this._selected.length;
      return {
        label: this.t("action.update_rooms", { n }),
        icon: "mdi:playlist-check",
        run: () => {
          const segments = [...this._selected];
          this._selected = [];
          this._call(DOMAIN, "vacuum_clean_segment", { entity_id, segments, repeats, ...stain });
          this.requestUpdate();
        },
      };
    }
    if (this.mode === "zone" && this._zones.length) {
      const n = this._zones.length;
      return {
        label: n === 1 ? this.t("action.clean_zone") : this.t("action.clean_zones", { n }),
        icon: "mdi:selection-drag",
        run: () => {
          const zone = [...this._zones];
          this._zones = [];
          this._call(DOMAIN, "vacuum_clean_zone", { entity_id, zone, repeats, ...stain });
          this.requestUpdate();
        },
      };
    }
    if (this.mode === "spot" && this._point) {
      return {
        label: this.t("action.clean_spot"),
        icon: "mdi:target",
        run: () => {
          const pt = this._point!;
          this._point = undefined;
          this._call(DOMAIN, "vacuum_clean_spot", { entity_id, points: [pt], repeats, ...stain });
          this.requestUpdate();
        },
      };
    }
    if (this.mode === "goto" && this._point) {
      return {
        label: this.t("action.go_here"),
        icon: "mdi:map-marker-right-outline",
        run: () => {
          const [x, y] = this._point!;
          this._point = undefined;
          this._call(DOMAIN, "vacuum_goto", { entity_id, x, y });
          this.requestUpdate();
        },
      };
    }
    return undefined;
  }

  /** What the big button does now: pause or resume a job, or start one for the current mode. */
  private _primary(): { label: string; icon: string; run?: () => void } {
    const v = this.vacuum;
    const entity_id = this.res.vacuum;
    if (!v || !hasValue(v)) return { label: this.t("action.start"), icon: "mdi:play" };
    const a = v.attributes;
    if (v.state === "cleaning" || (v.state === "returning" && !a.returning_paused)) {
      return { label: this.t("action.pause"), icon: "mdi:pause", run: () => this._call("vacuum", "pause", { entity_id }) };
    }
    if (v.state === "paused" || a.returning_paused) {
      return { label: this.t("action.resume"), icon: "mdi:play", run: () => this._call("vacuum", "start", { entity_id }) };
    }
    const repeats = this._repeats;
    const stain = this._stainCleaning && this._canStainClean() ? { water_stain_cleaning: true } : {};
    switch (this.mode) {
      case "rooms": {
        const n = this._selected.length;
        return {
          label: n === 1 ? this.t("action.clean_room") : n ? this.t("action.clean_rooms", { n }) : this.t("action.start"),
          icon: "mdi:play",
          run: n ? () => this._call(DOMAIN, "vacuum_clean_segment", { entity_id, segments: this._selected, repeats, ...stain }) : undefined,
        };
      }
      case "zone": {
        const n = this._zones.length;
        return {
          label: n === 1 ? this.t("action.clean_zone") : n ? this.t("action.clean_zones", { n }) : this.t("action.start"),
          icon: "mdi:play",
          run: n ? () => this._call(DOMAIN, "vacuum_clean_zone", { entity_id, zone: this._zones, repeats, ...stain }) : undefined,
        };
      }
      case "spot":
        return {
          label: this.t("action.clean_spot"),
          icon: "mdi:play",
          run: this._point ? () => this._call(DOMAIN, "vacuum_clean_spot", { entity_id, points: [this._point], repeats, ...stain }) : undefined,
        };
      case "goto":
        return {
          label: this.t("action.go_here"),
          icon: "mdi:map-marker-right-outline",
          run: this._point ? () => this._call(DOMAIN, "vacuum_goto", { entity_id, x: this._point![0], y: this._point![1] }) : undefined,
        };
      default:
        return { label: this.t("action.start"), icon: "mdi:play", run: () => this._call("vacuum", "start", { entity_id }) };
    }
  }

  // ---------------------------------------------------------------- render

  /** True when the config hides that part of the card. */
  private _hidden(section: Section): boolean {
    return !!this._config?.hide?.includes(section);
  }

  /** The whole card, or a short notice when the robot is not configured or not found. */
  protected render() {
    if (!this._config || !this._hass) return nothing;
    if (!this.res.deviceId && !this.res.vacuum) {
      return html`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`;
    }
    if (!this.vacuum) {
      return html`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`;
    }
    return html`<ha-card>
      <div class="card">
        <div class="layout">
          ${this._hidden("header") ? nothing : this._header()}
          ${this._hidden("alerts") ? nothing : this._alerts()}
          ${this._hidden("status") ? nothing : this._status()}
          ${this._hidden("map") ? nothing : this._map()}
          ${this._hidden("modes") ? nothing : this._modesBar()}
          ${this._hidden("actions") ? nothing : this._actions()}
          ${this._hidden("shortcuts") ? nothing : this._shortcutsBar()}
          ${this._hidden("quick") ? nothing : this._quick()}
          ${this._hidden("menu") ? nothing : this._menu()}
        </div>
      </div>
      ${this._sheet ? nothing : this._selectMenu()}
      ${this._sheet ? nothing : this._obstaclePanel()}
      ${this._dialog()}
    </ha-card>`;
  }

  /** Concise active mode label while running (e.g. "CleanGenius · Routine · Aspirer & laver"). */
  private _runningModeLine(v: HassEntity): string | undefined {
    const a = v.attributes;
    if (a.cleangenius_cleaning || (typeof a.cleangenius === "string" && a.cleangenius && a.cleangenius.toLowerCase() !== "off")) {
      const cgLevel = this._attrModeLabel(a.cleangenius);
      const cgMode = this._attrModeLabel(a.cleangenius_mode || a.cleaning_mode);
      return ["CleanGenius", cgLevel, cgMode].filter(Boolean).join(" · ");
    }
    if (a.cleaning_mode) return this._attrModeLabel(a.cleaning_mode) || undefined;
    return undefined;
  }

  /** Tile-style header: icon tinted by state, name, crisp status/mode line and battery. */
  private _header() {
    const v = this.vacuum!;
    const err = this.st(this.eid("sensor.error"));
    const hasError = v.state === "error" || (hasValue(err) && !NO_ERROR.has(err.state));
    const vs = String(v.attributes.vacuum_state ?? "");
    const running = RUNNING.has(v.state);
    const active = running || !!v.attributes.washing || !!v.attributes.drying || vs === "washing" || vs === "washing_paused" || vs === "drying";
    const tile = hasError ? "var(--error-color, #db4437)" : active ? "var(--card-accent)" : "var(--state-inactive-color, #9e9e9e)";
    // sensor.state says what the robot is doing ("Charging completed", "Drying", "Sweeping and mopping"); sensor.status is coarser
    const detail = this.st(this.eid("sensor.state"));
    const status = this.st(this.eid("sensor.status"));
    const baseState = hasValue(detail) ? this.fmt(detail) : hasValue(status) ? this.fmt(status) : this.fmt(v);
    const modeLine = running ? this._runningModeLine(v) : undefined;
    const isCG = running && !!(v.attributes.cleangenius_cleaning || (typeof v.attributes.cleangenius === "string" && v.attributes.cleangenius.toLowerCase() !== "off"));
    const activelyCleaning = v.state === "cleaning" && !v.attributes.washing && !v.attributes.drying && !v.attributes.returning_to_wash && vs !== "washing" && vs !== "washing_paused" && vs !== "drying";
    const subtitle = activelyCleaning && modeLine
      ? modeLine
      : running && isCG
        ? `${baseState} · CleanGenius`
        : baseState;
    const name = this._config!.name || this.res.deviceName || String(v.attributes.friendly_name ?? "");
    const battery = this.st(this.eid("sensor.battery_level"));
    const level = hasValue(battery) ? Number(battery.state) : Number(v.attributes.battery_level ?? v.attributes.battery);
    const charging = this.st(this.eid("binary_sensor.charging_state"))?.state === "on" || !!v.attributes.charging;
    const batColor = level <= 15 ? "var(--error-color, #db4437)" : level <= 30 ? "var(--warning-color, #ffa600)" : charging ? "var(--success-color, #43a047)" : "var(--secondary-text-color)";
    const icon = this._config!.icon || (hasError ? "mdi:robot-vacuum-alert" : "mdi:robot-vacuum");
    const openVac = () => this.moreInfo(v.entity_id);
    return html`<div class="tile" style="--tile-color:${tile}">
      <div class="tile-main" role="button" tabindex="0" @click=${openVac} @keydown=${onKey(openVac)}>
        <div class="tile-icon"><ha-icon icon=${icon}></ha-icon>${hasError ? html`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>` : nothing}</div>
        <div class="tile-info">
          <span class="primary">${name}</span>
          <span class="secondary ${isCG ? "cg" : ""}">${isCG ? html`<ha-icon class="cg-ico" icon="mdi:auto-fix"></ha-icon>` : nothing}<span class="secondary-text">${subtitle}</span></span>
        </div>
      </div>
      ${Number.isFinite(level)
        ? html`<button class="battery" style="--battery-color:${batColor}" title=${this.t("status.battery")}
            @click=${() => this.moreInfo(battery?.entity_id ?? v.entity_id)}>
            <ha-icon icon=${batteryIcon(level, charging)}></ha-icon>${Math.round(level)}%
          </button>`
        : nothing}
    </div>`;
  }

  /** Errors, warnings and notices that need the user. */
  private _alerts() {
    const list: Alert[] = [];
    const v = this.vacuum!;
    if (!hasValue(v)) list.push({ type: "warning", icon: "mdi:wifi-off", title: this.t("status.offline") });
    const err = this.st(this.eid("sensor.error"));
    const clear = this.eid("button.clear_warning");
    if (hasValue(err) && !NO_ERROR.has(err.state)) {
      const desc = String(err.attributes.description ?? "");
      list.push({
        type: "error",
        icon: "mdi:alert-circle-outline",
        title: this.fmt(err),
        text: desc && desc !== this.fmt(err) ? desc : undefined,
        entity: err.entity_id,
        action: clear && this.st(clear)?.state !== "unavailable" ? { label: this.label(clear), run: () => this.press(clear) } : undefined,
      });
    } else {
      const problem = this.st(this.eid("binary_sensor.problem"));
      if (problem?.state === "on") list.push({ type: "warning", icon: "mdi:alert-outline", title: this.label(problem.entity_id), text: [problem.attributes.type, problem.attributes.code].filter(Boolean).join(" "), entity: problem.entity_id });
    }
    const water = this.st(this.eid("sensor.low_water_warning"));
    if (hasValue(water) && water.state !== "no_warning") list.push({ type: "warning", icon: "mdi:water-alert-outline", title: this.fmt(water), entity: water.entity_id });
    for (const key of TANK_KEYS) {
      const st = this.st(this.eid(key));
      if (hasValue(st) && !TANK_OK.has(st.state)) list.push({ type: "warning", icon: "mdi:alert-outline", title: `${this.label(st.entity_id)}: ${this.fmt(st)}`, entity: st.entity_id });
    }
    const maint = this.st(this.eid("binary_sensor.maintenance"));
    const items: string[] = maint?.state === "on" ? maint.attributes.items ?? [] : [];
    // The card's consumables at 5 % or less, then the integration's notice: mostly the same parts
    const parts = uniqueParts([
      ...CONSUMABLES.map((c) => consumablePart(this, c)).filter(({ left }) => hasValue(left) && Number(left.state) <= 5),
      ...items.map((item) => maintenancePart(this, item)),
    ]);
    if (parts.length) {
      list.push({
        type: "info",
        icon: "mdi:wrench-clock",
        title: this.t("sheet.maintenance"),
        text: parts.map((p) => partText(this, p)).join(" · "),
        action: { label: this.t("common.more_info"), run: () => this._openSheet("maintenance") },
      });
    }
    if (!list.length) return nothing;
    return html`<div class="alerts">
      ${list.map((a) => html`<div class="alert ${a.type}" role=${a.type === "error" ? "alert" : "status"}>
        <ha-icon icon=${a.icon}></ha-icon>
        <div class="alert-text" role=${a.entity ? "button" : nothing} tabindex=${a.entity ? "0" : nothing}
          @click=${() => a.entity && this.moreInfo(a.entity)} @keydown=${onKey(() => a.entity && this.moreInfo(a.entity))}>
          <div class="alert-title">${a.title}</div>
          ${a.text ? html`<div>${a.text}</div>` : nothing}
        </div>
        ${a.action ? html`<button class="text-button" @click=${a.action.run}>${a.action.label}</button>` : nothing}
      </div>`)}
    </div>`;
  }

  /** Human-readable localized label for a vacuum attribute value (used when selects are locked during a run). */
  private _attrModeLabel(raw: unknown): string {
    const norm = String(raw ?? "").trim().toLowerCase().replace(/\s+/g, "_");
    if (!norm || norm === "off" || norm === "unknown" || norm === "unavailable") return "";
    const map: Record<string, StringKey> = {
      routine_cleaning: "schedule.cg_routine",
      deep_cleaning: "schedule.cg_deep",
      sweeping: "schedule.cm_sweeping",
      mopping: "schedule.cm_mopping",
      sweeping_and_mopping: "schedule.cm_both",
      vacuum_and_mop: "schedule.cm_both",
      mopping_after_sweeping: "schedule.cm_after",
      mop_after_vacuum: "schedule.cm_after",
      quiet: "schedule.suc_quiet",
      silent: "schedule.suc_quiet",
      standard: "schedule.suc_standard",
      strong: "schedule.suc_strong",
      turbo: "schedule.suc_turbo",
    };
    const key = map[norm];
    if (key) return this.t(key);
    return String(raw);
  }

  /** Unified single-line live progress bar while running, plus station activity or last run when idle. */
  private _status() {
    const v = this.vacuum!;
    if (!hasValue(v)) return nothing;
    const chips: TemplateResult[] = [];
    const chip = (key: string, icon: string, text?: string, label?: string) => {
      const st = this.st(this.eid(key));
      if (!hasValue(st)) return;
      chips.push(html`<button class="chip" @click=${() => this.moreInfo(st.entity_id)}>
        <ha-icon icon=${icon}></ha-icon>${label ? html`<span class="label">${label}</span>` : nothing}<span>${text ?? this.fmt(st)}</span>
      </button>`);
    };
    const running = RUNNING.has(v.state);
    let liveBar: TemplateResult | typeof nothing = nothing;
    if (running) {
      const progress = this.st(this.eid("sensor.cleaning_progress"));
      const area = this.st(this.eid("sensor.cleaned_area"));
      const time = this.st(this.eid("sensor.cleaning_time"));
      const room = v.state === "cleaning" ? this.st(this.eid("sensor.current_room")) : undefined;
      const pct = hasValue(progress) ? Math.max(0, Math.min(100, Number(progress.state))) : NaN;
      const metrics: TemplateResult[] = [];
      if (Number.isFinite(pct) && pct > 0) {
        metrics.push(html`<button class="live-stat accent" @click=${() => this.moreInfo(progress!.entity_id)}>${Math.round(pct)}%</button>`);
      }
      if (hasValue(area)) {
        metrics.push(html`<button class="live-stat" @click=${() => this.moreInfo(area!.entity_id)}>${this.fmt(area!)}</button>`);
      }
      if (hasValue(time)) {
        metrics.push(html`<button class="live-stat" @click=${() => this.moreInfo(time!.entity_id)}>${this.fmt(time!)}</button>`);
      }
      if (metrics.length || hasValue(room)) {
        liveBar = html`<div class="live-bar">
          <div class="live-metrics">
            ${metrics.map((m, i) => html`${i > 0 ? html`<span class="live-sep" aria-hidden="true">·</span>` : nothing}${m}`)}
          </div>
          ${hasValue(room)
            ? html`<button class="live-room" @click=${() => this.moreInfo(room!.entity_id)}>
                <span class="live-room-dot"></span><span>${room!.state}</span>
              </button>`
            : nothing}
          ${Number.isFinite(pct) && pct > 0
            ? html`<div class="live-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(pct)}>
                <div class="live-progress-fill" style="width:${pct}%"></div>
              </div>`
            : nothing}
        </div>`;
      }
    }
    let drainageShown = false;
    for (const [key, icon] of [
      ["sensor.self_wash_base_status", "mdi:water-sync"],
      ["sensor.auto_empty_status", "mdi:delete-empty-outline"],
      ["sensor.drainage_status", "mdi:water-pump"],
      ["sensor.station_drainage_status", "mdi:water-pump"],
      ["sensor.dust_bag_drying_status", "mdi:sack"],
    ] as const) {
      if (key === "sensor.station_drainage_status" && drainageShown) continue;
      const st = this.st(this.eid(key));
      if (hasValue(st) && !IDLE.has(st.state)) {
        chip(key, icon);
        if (key === "sensor.drainage_status") drainageShown = true;
      }
    }
    const drying = this.st(this.eid("sensor.drying_progress"));
    if (hasValue(drying) && Number(drying.state) > 0) {
      const left = this.st(this.eid("sensor.drying_left"));
      chip("sensor.drying_progress", "mdi:fan", `${this.fmt(drying)}${hasValue(left) ? ` · ${this.fmt(left)}` : ""}`, this.t("status.drying"));
    }
    if (!running) {
      const area = this.st(this.eid("sensor.cleaned_area"));
      const time = this.st(this.eid("sensor.cleaning_time"));
      if (hasValue(area) && Number(area.state) > 0) {
        chip("sensor.cleaned_area", "mdi:history", [this.fmt(area), hasValue(time) ? this.fmt(time) : ""].filter(Boolean).join(" · "), this.t("status.last_run"));
      }
    }
    if (liveBar === nothing && !chips.length) return nothing;
    return html`<div class="status">
      ${liveBar}
      ${chips.length ? html`<div class="chips">${chips}</div>` : nothing}
    </div>`;
  }

  /**
   * The map card: top bar (floor, schedule, skip), unobstructed map canvas,
   * and bottom footer (room strip / order / hint + contextual selection tools).
   * Nothing floats over the floor plan except the discreet zoom control.
   */
  private _map() {
    const model = this._model();
    const mode = this.mode;
    if (model) {
      const cfg = this._config!;
      const rot = (((model.rotation ?? 0) + (cfg.rotate ?? 0)) % 360 + 360) % 360;
      const wb = worldBox(model.bounds, rot);
      const aspect = Math.min(1.8, Math.max(0.8, (wb.maxX - wb.minX) / Math.max(1, wb.maxY - wb.minY)));
      const canvasStyle = cfg.map_height ? `height:${Number(cfg.map_height)}px` : `--map-aspect:${aspect.toFixed(3)}`;
      let hint = "";
      if (mode === "zone") {
        hint = this._zones.length >= MAX_ZONES ? this.t("map.max_zones", { n: MAX_ZONES }) : this.t(this._zones.length ? "hint.zone_edit" : "hint.zone");
      } else if (mode === "spot" && !this._point) hint = this.t("hint.spot");
      else if (mode === "goto" && !this._point) hint = this.t("hint.goto");
      const strip = mode === "rooms" ? this._roomChips("map-rooms") : mode === "all" ? this._orderStrip() : nothing;
      const selTools = this._selectionTools("map-sel-tools");
      const head = this._mapHead();
      const hasFoot = strip !== nothing || !!hint || selTools !== nothing;
      const extras = this._mapExtras();
      const v = this.vacuum;
      const curSeg = v && v.state === "cleaning" ? Number(v.attributes.current_segment) : NaN;
      return html`<div class="map-wrap">
          ${head}
          <div class="map-canvas" style=${canvasStyle}>
            <frhome-dreame-card-map
              .model=${model}
              .mode=${mode}
              .rooms=${this.rooms}
              .selected=${this._selected}
              .zones=${this._zones}
              .point=${this._point}
              .extraRotation=${cfg.rotate ?? 0}
              .insetTop=${MAP_INSET}
              .insetBottom=${MAP_INSET}
              .simplifyMap=${cfg.simplify_map !== false}
              .currentRoom=${Number.isFinite(curSeg) ? curSeg : undefined}
              .activeRooms=${this._activeSegments()}
              .completedRooms=${this._completedSegments()}
              .showPath=${cfg.show_path !== false}
              .showRestrictions=${cfg.show_restrictions !== false}
              .showLabels=${cfg.show_room_labels !== false}
              .furniture=${cfg.show_furniture === false ? NONE : extras.furniture}
              .carpets=${cfg.show_furniture === false ? NONE : extras.carpets}
              .obstacles=${cfg.show_obstacles === false ? NONE : extras.obstacles}
              .features=${cfg.show_restrictions === false ? EMPTY_FEATURES : extras.features}
              @obstacle-tap=${(e: CustomEvent) => this._obstaclePop.open(e.detail.id, e.detail.anchor, e.detail.keyboard)}
              .labels=${{
                zoomIn: this.t("map.zoom_in"),
                zoomOut: this.t("map.zoom_out"),
                fit: this.t("map.fit"),
                deleteZone: this.t("map.delete_zone"),
                editZone: this.t("map.edit_zone"),
              }}
              @room-tap=${(e: CustomEvent) => this._onMapTap(() => this._toggleRoom(e.detail.id))}
              @zones-change=${(e: CustomEvent) => { this._zones = e.detail.zones; this.requestUpdate(); }}
              @point-change=${(e: CustomEvent) => this._onMapTap(() => (this._point = e.detail.point))}
              @tap-undo=${() => this._undoMapTap()}
            ></frhome-dreame-card-map>
          </div>
          ${hasFoot
            ? html`<div class="map-foot">
                ${strip !== nothing ? strip : hint ? html`<div class="map-hint">${hint}</div>` : nothing}
                ${selTools}
              </div>`
            : nothing}
        </div>
        ${model.kind === "image" ? html`<div class="map-note">${this.t("map.static_hint")}</div>` : nothing}`;
    }
    const hasCamera = !!this.eid("camera.map_data") || !!this.eid("camera.map");
    const loading = this._loader.loading || !!this._imageLoading;
    const placeholder = hasCamera
      ? html`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${loading ? "mdi:map-clock-outline" : "mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(loading ? "map.loading" : "map.unavailable")}</span>
          ${!loading && !this.eid("camera.map_data") ? html`<span>${this.t("map.static_hint")}</span>` : nothing}
        </div></div>`
      : nothing;
    return html`${placeholder}${this._roomChips("chips rooms")}`;
  }

  /**
   * Rooms in the order the robot cleans them: the per-room order selects when
   * every visible room has one, else the robot's cleaning_sequence, else as listed.
   */
  private _cleaningOrder(): RoomInfo[] {
    const rooms = this.rooms.filter((r) => !r.hidden);
    const seq = this.cleaningOrder;
    if (seq.length) {
      const pos = new Map(seq.map((id, i) => [id, i]));
      return [...rooms].sort((a, b) => (pos.get(a.id) ?? 99) - (pos.get(b.id) ?? 99));
    }
    const order = (r: RoomInfo) => Number(this.value(this.roomEntity(r.id, "select.order") ?? ""));
    if (rooms.every((r) => Number.isFinite(order(r)))) return [...rooms].sort((a, b) => order(a) - order(b));
    return rooms;
  }

  /**
   * Whole-home mode: the cleaning order in the map's bottom band. While a job
   * runs, the current room is filled and the finished ones get a check. A chip
   * opens that room in the Rooms sheet, where the order can be changed.
   */
  private _orderStrip() {
    const rooms = this._cleaningOrder();
    if (rooms.length < 2) return nothing;
    const v = this.vacuum;
    const running = !!v && RUNNING.has(v.state);
    const current = running ? Number(v!.attributes.current_segment) : NaN;
    const done = new Set<number>(running && Array.isArray(v!.attributes.completed_segments) ? v!.attributes.completed_segments.map(Number) : []);
    const title = this.t("group.order");
    return html`<div class="map-rooms" role="group" aria-label=${title} @wheel=${wheelToHorizontal} @scroll=${onStripScroll}
      @pointerdown=${onStripPointerDown} @pointermove=${onStripPointerMove} @pointerup=${onStripPointerUp} @pointercancel=${onStripPointerUp}>
      <span class="strip-label" title=${title}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${title}</span></span>
      ${rooms.map((r, i) => {
        const isDone = done.has(r.id);
        return html`<button
          class="chip ${isDone ? "done" : ""}"
          aria-current=${r.id === current ? "true" : nothing}
          title=${`${i + 1}. ${r.name}`}
          @click=${() => this._openRoom(r.id)}
        >
          <span class="order ${isDone ? "check" : ""}">${isDone ? html`<ha-icon icon="mdi:check"></ha-icon>` : i + 1}</span><span>${r.name}</span>
        </button>`;
      })}
    </div>`;
  }

  /** Scrolls the order strip (not the page) so the room being cleaned is in the middle, once per room. */
  /** A newly shown sheet starts at its top, with its tab scrolled into view in the tab row. */
  private _onSheetSwitched() {
    if (this._sheet === this._shownSheet) return;
    this._shownSheet = this._sheet;
    if (!this._sheet) return;
    const content = this.renderRoot.querySelector<HTMLElement>(".dialog-content");
    if (content) content.scrollTop = 0;
    const tabs = this.renderRoot.querySelector<HTMLElement>(".dialog-tabs");
    const tab = tabs?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (tabs && tab) {
      const left = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
      tabs.scrollTo({ left: Math.max(0, left), behavior: "auto" });
    }
  }

  private _scrollStripToCurrent() {
    const chip = this.renderRoot.querySelector<HTMLElement>('.map-rooms .chip[aria-current="true"]');
    const key = chip?.title;
    if (!chip || key === this._stripRoom) {
      if (!chip) this._stripRoom = undefined;
      return;
    }
    this._stripRoom = key;
    const strip = chip.parentElement!;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }

  /** Opens the Rooms sheet with one room expanded. */
  private _openRoom(id: number) {
    this.expanded.add(`room-${id}`);
    this._openSheet("rooms");
  }

  /** Furniture, carpets, obstacles and Gen5 map features from the map camera, rebuilt only when the camera's state changes. */
  private _mapExtras() {
    const cam = this.mapCamera;
    if (!this._extrasCache || this._extrasCache.key !== cam) {
      const attrs = cam?.attributes;
      this._extrasCache = {
        key: cam,
        furniture: readFurniture(attrs),
        carpets: readCarpets(attrs),
        obstacles: readObstacles(attrs),
        features: readMapFeatures(attrs),
      };
    }
    return this._extrasCache;
  }

  /** Panel of the obstacle tapped on the map: its photo, type, room, confidence and ignore toggle. */
  private _obstaclePanel() {
    const o = this._mapExtras().obstacles.find((x) => x.id === this._obstaclePop.key);
    const content = o
      ? html`${o.picture
            ? html`<img class="obstacle-photo" src=${o.picture} alt=${o.type ?? ""} />`
            : html`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${o.type ?? this.t("obstacle.unknown")}</strong>
            <span class="muted">${[o.room, o.possibility !== undefined ? this.t("obstacle.confidence", { n: o.possibility }) : ""].filter(Boolean).join(" · ")}</span>
            ${o.ignored ? html`<span class="muted">${this.t("obstacle.ignored")}</span>` : nothing}
            ${this.canIgnoreObstacle
              ? html`<button class="text-button obstacle-action" @click=${() => {
                  this.setObstacleIgnore(o.x, o.y, !o.ignored);
                  this._obstaclePop.close();
                }}>
                  <ha-icon icon=${o.ignored ? "mdi:eye-outline" : "mdi:eye-off-outline"}></ha-icon>
                  <span>${this.t(o.ignored ? "obstacle.unignore" : "obstacle.ignore")}</span>
                </button>`
              : nothing}
          </div>`
      : nothing;
    return this._obstaclePop.render(content, "dialog", o?.type ?? this.t("obstacle.unknown"));
  }

  /** Room chips for rooms mode: shows manual pick order, or the live running queue (current / queued / completed) with 1-tap add/exclude. */
  private _roomChips(cls: string) {
    const rooms = this.rooms.filter((r) => !r.hidden);
    if (this.mode !== "rooms" || !rooms.length) return nothing;
    const v = this.vacuum;
    const running = !!v && RUNNING.has(v.state);
    const editing = this._selected.length > 0;
    const cur = running ? Number(v!.attributes.current_segment) : NaN;
    const done = new Set(this._completedSegments());
    const rem = this._remainingSegments();
    return html`<div class=${cls} role="group" aria-label=${this.t("mode.rooms")} @wheel=${wheelToHorizontal} @scroll=${onStripScroll}
      @pointerdown=${onStripPointerDown} @pointermove=${onStripPointerMove} @pointerup=${onStripPointerUp} @pointercancel=${onStripPointerUp}>
      ${rooms.map((r) => {
        if (editing || !running) {
          const i = this._selected.indexOf(r.id);
          return html`<button class="chip" aria-pressed=${i >= 0 ? "true" : "false"} style="--chip-color:${roomColor(r.id)}" @click=${() => this._toggleRoom(r.id)}>
            ${i >= 0 ? html`<span class="order">${i + 1}</span>` : html`<ha-icon icon=${r.icon || "mdi:home-outline"}></ha-icon>`}<span>${r.name}</span>
          </button>`;
        }
        const isCurrent = r.id === cur;
        const isDone = done.has(r.id);
        const qIdx = rem.indexOf(r.id);
        return html`<button
          class="chip ${isDone ? "done" : ""} ${qIdx >= 0 && !isCurrent ? "queued" : ""}"
          aria-current=${isCurrent ? "true" : nothing}
          style="--chip-color:${roomColor(r.id)}"
          @click=${() => this._toggleRoom(r.id)}
        >
          ${isDone
            ? html`<span class="order check"><ha-icon icon="mdi:check"></ha-icon></span>`
            : qIdx >= 0
              ? html`<span class="order">${qIdx + 1}</span>`
              : html`<ha-icon icon=${r.icon || "mdi:home-outline"}></ha-icon>`}
          <span>${r.name}</span>
        </button>`;
      })}
    </div>`;
  }

  /**
   * The robot's floor when it has two or more maps: a chip that lists them. During a
   * run only the name, since the robot keeps its map until the run ends.
   */
  private _floorChip() {
    const id = this.eid("select.selected_map");
    const st = this.st(id);
    const options: string[] = st?.attributes.options ?? [];
    if (!id || !isUsable(st) || options.length < 2) return nothing;
    const name = this.label(id);
    const current = this.value(id) ?? st.state;
    const label = `${name}: ${this.fmt(st, current)}`;
    const content = html`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(st, current)}</span>`;
    const v = this.vacuum;
    if (v && RUNNING.has(v.state)) return html`<span class="chip floor" title=${label}>${content}</span>`;
    if (!HAS_POPOVER) {
      return html`<label class="chip floor" title=${label}>${content}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${name} .value=${current} @change=${(e: Event) => this.setOption(id, (e.target as HTMLSelectElement).value)}>
          ${options.map((o) => html`<option value=${o} ?selected=${o === current}>${this.fmt(st, o)}</option>`)}
        </select>
      </label>`;
    }
    const open = this.menuFor === id;
    return html`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${open ? "true" : "false"} aria-label=${label} title=${label}
      @click=${(e: MouseEvent) => this.openMenu(id, e.currentTarget as HTMLElement, e.detail === 0)}>
      ${content}<ha-icon class="chevron" icon=${open ? "mdi:menu-up" : "mdi:menu-down"}></ha-icon>
    </button>`;
  }

  /** Compact schedule pill on the map showing the next scheduled cleaning (1-tap to open Scheduler). */
  private _scheduleChip() {
    if (!this.scheduleEntity) return nothing;
    const next = nextScheduledRun(this.schedules);
    const dayKeys: StringKey[] = ["schedule.day_1", "schedule.day_2", "schedule.day_3", "schedule.day_4", "schedule.day_5", "schedule.day_6", "schedule.day_7"];
    const text = next
      ? `${next.isToday ? this.t("schedule.today_short") : next.isTomorrow ? this.t("schedule.tomorrow_short") : this.t(dayKeys[next.day - 1])} ${next.time}`
      : this.t("sheet.schedule");
    return html`<button class="chip ${next ? "active" : ""}" aria-label=${this.t("sheet.schedule")} title=${this.t("sheet.schedule")}
      @click=${() => this._openSheet("schedule")}>
      <ha-icon icon=${next ? "mdi:calendar-clock" : "mdi:calendar-clock-outline"}></ha-icon><span>${text}</span>
    </button>`;
  }

  /** True when the user has picked at least one target for the active mode. */
  private _hasSelection(): boolean {
    switch (this.mode) {
      case "rooms": return this._selected.length > 0;
      case "zone": return this._zones.length > 0;
      case "spot":
      case "goto": return !!this._point;
      default: return false;
    }
  }

  /** Top bar of the map card (outside the floor plan): floor selector, schedule and live skip-room button. */
  private _mapHead() {
    const v = this.vacuum;
    const running = !!v && RUNNING.has(v.state);
    const hasSelection = this._hasSelection();
    const floor = this._floorChip();
    const sched = this._scheduleChip();
    const curSeg = running && v!.state === "cleaning" ? Number(v!.attributes.current_segment) : NaN;
    const canSkip = !hasSelection && Number.isFinite(curSeg) && this._remainingSegments().some((id) => id !== curSeg);
    const curRoomName = canSkip ? this.rooms.find((r) => r.id === curSeg)?.name : undefined;
    if (floor === nothing && sched === nothing && !curRoomName) return nothing;
    return html`<div class="map-head">
      <div class="map-head-start">${floor}</div>
      <div class="map-head-end">
        ${curRoomName
          ? html`<button class="chip" aria-label=${this.t("action.skip_room", { name: curRoomName })} title=${this.t("action.skip_room", { name: curRoomName })}
              @click=${() => this._skipCurrentRoom()}>
              <ha-icon icon="mdi:skip-next"></ha-icon>
              <span class="lbl-full">${this.t("action.skip_room", { name: curRoomName })}</span>
              <span class="lbl-short">${this.t("action.skip_short")}</span>
            </button>`
          : nothing}
        ${sched}
      </div>
    </div>`;
  }

  /** Contextual selection tools (passes, stain cleaning, clear) shown only when the user picks rooms, a zone or a point. */
  private _selectionTools(cls: string) {
    if (!this._hasSelection()) return nothing;
    const mode = this.mode;
    const targeted = mode === "rooms" || mode === "zone" || mode === "spot";
    const passes = `${this.t("action.passes")} ×${this._repeats}`;
    const stainAvailable = targeted && this._canStainClean();
    return html`<div class=${cls}>
      ${targeted
        ? html`<button class="chip" aria-label=${passes} title=${passes} @click=${() => { this._repeats = (this._repeats % 3) + 1; this.requestUpdate(); }}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`
        : nothing}
      ${stainAvailable
        ? html`<button class="chip" aria-pressed=${this._stainCleaning ? "true" : "false"} aria-label=${this.t("action.stain_cleaning")} title=${this.t("action.stain_cleaning")}
            @click=${() => { this._stainCleaning = !this._stainCleaning; this.requestUpdate(); }}>
            <ha-icon icon="mdi:water-check-outline"></ha-icon>
            <span class="lbl-full">${this.t("action.stain_cleaning")}</span>
            <span class="lbl-short">${this.t("action.stain_short")}</span>
          </button>`
        : nothing}
      <button class="chip clear-chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${() => this._clearSelection()}>
        <ha-icon icon="mdi:close-circle-outline"></ha-icon>
        <span class="lbl-full">${this.t("action.clear")}</span>
        <span class="lbl-short">${this.t("action.clear_short")}</span>
      </button>
    </div>`;
  }

  /** Saved robot shortcuts right on the card for one-tap launch. */
  private _shortcutsBar() {
    const shortcuts = Object.values((this.vacuum?.attributes.shortcuts ?? {}) as Record<string, { id: number; name: string; running?: boolean }>);
    if (!shortcuts.length) return nothing;
    return html`<div class="shortcuts-strip" role="group" aria-label=${this.t("group.shortcuts")} @wheel=${wheelToHorizontal} @scroll=${onStripScroll}
      @pointerdown=${onStripPointerDown} @pointermove=${onStripPointerMove} @pointerup=${onStripPointerUp} @pointercancel=${onStripPointerUp}>
      ${shortcuts.map((s) => html`<button class="chip ${s.running ? "active" : ""}" @click=${() => this.startShortcut(s.id)}>
        <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${s.name}</span>
      </button>`)}
    </div>`;
  }

  /** Segmented control of the cleaning modes with readable labels on every screen size. */
  private _modesBar() {
    const modes = this._modes();
    if (modes.length < 2) return nothing;
    const mode = this.mode;
    const shortKey = (m: Mode): StringKey => (m === "all" ? "mode.all_short" : m === "goto" ? "mode.goto_short" : (`mode.${m}` as StringKey));
    return html`<div class="segmented" role="radiogroup">
        ${modes.map((m) => html`<button class="option" role="radio" aria-checked=${mode === m ? "true" : "false"} aria-label=${this.t(`mode.${m}` as StringKey)} title=${this.t(`mode.${m}` as StringKey)} @click=${() => this._setMode(m)}>
          <ha-icon icon=${MODE_ICONS[m]}></ha-icon>
          <span class="lbl-full">${this.t(`mode.${m}` as StringKey)}</span>
          <span class="lbl-short">${this.t(shortKey(m))}</span>
        </button>`)}
      </div>
      ${this._model() ? nothing : this._selectionTools("chips tools")}`;
  }

  /** Interactive quick settings when editable, or a compact 1-row summary card when locked during cleaning (e.g. CleanGenius). */
  private _quick() {
    const v = this.vacuum;
    const running = !!v && RUNNING.has(v.state);
    const hasWetNum = hasValue(this.st(this.eid("number.wetness_level")));
    const keys = hasWetNum ? QUICK.filter((k) => k !== "select.mop_pad_humidity") : QUICK;
    const items = keys.map((key) => this.eid(key)).filter((id): id is string => !!id && isUsable(this.st(id)));
    const customized = this.value(this.eid("switch.customized_cleaning") ?? "") === "on";
    if (running && items.length === 0 && v) {
      const a = v.attributes;
      const isCG = !!(a.cleangenius_cleaning || (typeof a.cleangenius === "string" && a.cleangenius && a.cleangenius.toLowerCase() !== "off"));
      const cgLevel = isCG ? this._attrModeLabel(a.cleangenius) : "";
      const cm = this._attrModeLabel(isCG ? (a.cleangenius_mode || a.cleaning_mode) : a.cleaning_mode);
      const title = isCG ? `CleanGenius${cgLevel ? ` · ${cgLevel}` : ""}` : cm;
      const details: string[] = [];
      if (isCG && cm) details.push(cm);
      if (a.suction_level && String(a.cleaning_mode).toLowerCase() !== "mopping") {
        const s = this._attrModeLabel(a.suction_level);
        if (s) details.push(s);
      }
      const wet = Number(a.wetness_level);
      if (Number.isFinite(wet) && wet >= 1 && wet <= 32 && String(a.cleaning_mode).toLowerCase() !== "sweeping") {
        details.push(`${this.t(wetnessBandKey(wet))} ${wet}`);
      }
      if (a.cleaning_route) {
        const r = this._attrModeLabel(a.cleaning_route);
        if (r) details.push(r);
      }
      if (!title && !details.length) return nothing;
      return html`<button class="quick-summary ${isCG ? "accent" : ""}" title=${this.t("status.locked_while_running")} @click=${() => this._openSheet("cleaning")}>
        <span class="quick-summary-ico"><ha-icon icon=${isCG ? "mdi:auto-fix" : "mdi:tune-variant"}></ha-icon></span>
        <span class="quick-summary-text">
          <span class="quick-summary-title">${title}</span>
          ${details.length ? html`<span class="quick-summary-sub">${details.join(" · ")}</span>` : nothing}
        </span>
        <span class="quick-summary-end">
          <ha-icon class="quick-lock" icon="mdi:lock-outline"></ha-icon>
          <ha-icon class="quick-chev" icon="mdi:chevron-right"></ha-icon>
        </span>
      </button>`;
    }
    if (!items.length && !customized) return nothing;
    return html`<div class="quick">
      ${items.map((id) => {
        const st = this.st(id)!;
        const name = this.label(id);
        const control = id.startsWith("number.") ? numberInput(this, st, name) : selectPill(this, st, name);
        return html`<div class="quick-item"><span class="quick-label">${name}</span>${control}</div>`;
      })}
      ${customized
        ? html`<button class="chip quick-note" @click=${() => this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`
        : nothing}
    </div>`;
  }

  /** Primary actions, with a dedicated full-width confirmation bar when modifying targets live. */
  private _actions() {
    const v = this.vacuum!;
    const p = this._primary();
    const liveAction = this._liveRunAction();
    const entity_id = this.res.vacuum;
    const online = hasValue(v);
    const canStop = online && RUNNING.has(v.state);
    const canDock = online && v.state !== "docked" && v.state !== "returning";
    return html`<div class="actions-wrap">
      ${liveAction
        ? html`<div class="live-apply-row">
            <button class="button live-apply" @click=${() => liveAction.run()}>
              <ha-icon icon=${liveAction.icon}></ha-icon><span>${liveAction.label}</span>
            </button>
            <button class="button icon live-cancel" aria-label=${this.t("common.cancel")} title=${this.t("common.cancel")} @click=${() => this._clearSelection()}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>`
        : nothing}
      <div class="actions">
        <button class="button primary" ?disabled=${!p.run} @click=${() => p.run?.()}>
          <ha-icon icon=${p.icon}></ha-icon><span>${p.label}</span>
        </button>
        ${canStop
          ? html`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${() => this._call("vacuum", "stop", { entity_id })}>
              <ha-icon icon="mdi:stop"></ha-icon>
            </button>`
          : nothing}
        <button class="button icon" ?disabled=${!canDock} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${() => this._call("vacuum", "return_to_base", { entity_id })}>
          <ha-icon icon="mdi:home-import-outline"></ha-icon>
        </button>
        <button class="button icon wide-only" ?disabled=${!online} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${() => this.locate()}>
          <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
        </button>
        ${this.canRemote
          ? html`<button class="button icon wide-only" ?disabled=${!online} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${() => this.openRemote()}>
              <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
            </button>`
          : nothing}
      </div>
    </div>`;
  }

  /** Buttons that open the sheets; a dot marks the ones that need attention. */
  private _menu() {
    const lowConsumable = CONSUMABLES.some((c) => {
      const st = this.st(this.eid(`sensor.${c.key}_left`));
      return hasValue(st) && Number(st.state) <= 10;
    });
    const tankIssue = TANK_KEYS.some((k) => {
      const st = this.st(this.eid(k));
      return hasValue(st) && !TANK_OK.has(st.state);
    });
    const dots: Partial<Record<SheetName, boolean>> = {
      maintenance: lowConsumable || this.st(this.eid("binary_sensor.maintenance"))?.state === "on",
      station: tankIssue,
    };
    return html`<div class="menu">
      ${SHEETS.map((s) => html`<button class="menu-item" @click=${() => this._openSheet(s.name)}>
        ${dots[s.name] ? html`<span class="dot"></span>` : nothing}
        <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}` as StringKey)}</span>
      </button>`)}
    </div>`;
  }

  // ---------------------------------------------------------------- dialog

  /** Opens a sheet (dialog), closing any pending confirmation, open menu and obstacle panel. */
  private _openSheet(name: SheetName) {
    this._options.close();
    this._obstaclePop.close();
    if (name !== "remote") this._remoteHalt(true);
    this._sheet = name;
    this.confirming = undefined;
    if (name === "schedule") {
      this.scheduleDraft = undefined;
      this._syncSchedules(true);
    }
    this.requestUpdate();
  }

  /** Closes the sheet dialog (and its option menu). */
  private _closeSheet() {
    this._options.close();
    this._remoteHalt(true);
    this._sheet = undefined;
    this.scheduleDraft = undefined;
    this.confirming = undefined;
    this.requestUpdate();
  }

  /** Opens or closes the native dialog to match the selected sheet; keeps the current room in view. Popovers place themselves. */
  protected updated() {
    this._measureScreen();
    this._scrollStripToCurrent();
    this._onSheetSwitched();
    this.renderRoot.querySelectorAll(".map-rooms, .shortcuts-strip").forEach(updateFade);
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog) {
      if (this._sheet && !dialog.open) dialog.showModal();
      else if (!this._sheet && dialog.open) dialog.close();
    }
    if (dialog?.open) lockPage(this);
    else unlockPage(this);
  }

  /** Option list of the open select, styled like Home Assistant's menus. */
  private _selectMenu() {
    const id = this.menuFor;
    const st = this.st(id);
    const current = id ? this.value(id) : undefined;
    const options: string[] = st?.attributes.options ?? [];
    const items = st && id
      ? options.map((o) => html`<button
          class="menu-option"
          role="option"
          aria-selected=${o === current ? "true" : "false"}
          @click=${() => {
            if (o !== current) this.setOption(id, o);
            this._options.close();
          }}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(st, o)}</span>
        </button>`)
      : nothing;
    return this._options.render(items, "listbox", id ? this.label(id) : "");
  }

  /** The sheet dialog: title, tabs to switch sheet, content. Becomes a bottom sheet on phones. */
  private _dialog() {
    const name = this._sheet;
    const content = (() => {
      switch (name) {
        case "cleaning": return cleaningSheet(this);
        case "rooms": return roomsSheet(this);
        case "station": return stationSheet(this);
        case "maintenance": return maintenanceSheet(this);
        case "settings": return settingsSheet(this);
        case "history": return historySheet(this);
        case "schedule": return scheduleSheet(this);
        case "remote": return remoteSheet(this);
        default: return nothing;
      }
    })();
    const tabs = this.scheduleEntity
      ? [...SHEETS.slice(0, 2), { name: "schedule" as SheetName, icon: "mdi:calendar-clock-outline" }, ...SHEETS.slice(2)]
      : SHEETS;
    return html`<dialog
      class=${name && name !== "remote" ? "tabbed" : ""}
      aria-labelledby="sheet-title"
      @close=${() => this._sheet && this._closeSheet()}
      @click=${(e: Event) => e.target === e.currentTarget && Date.now() - this._options.closedAt > 300 && this._closeSheet()}
    >
      ${name
        ? html`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${name}` as StringKey)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${() => this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${name === "remote"
              ? nothing
              : html`<div class="dialog-tabs" role="tablist">
                  ${tabs.map((s) => html`<button class="chip" role="tab" aria-selected=${s.name === name ? "true" : "false"} @click=${() => this._openSheet(s.name)}>
                    <ha-icon icon=${s.icon}></ha-icon><span>${this.t(`sheet.${s.name}` as StringKey)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${content}</div>
            ${this._selectMenu()}`
        : nothing}
    </dialog>`;
  }
}
