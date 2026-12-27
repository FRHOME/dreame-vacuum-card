// Built-in non-admin-friendly Scheduler backed by a Home Assistant Core `local_todo`
// entity (default auto-discovered `todo.dreame_planning`) and executed server-side by
// Home Assistant automations + `script.dreame_lancer_programmation`.
//
// Storing schedules in `local_todo` lets non-admin users (such as family members on a
// wall tablet) create, edit, toggle, test and delete schedules with zero admin rights
// and no 255-character limit.

import { html, nothing, type TemplateResult } from "lit";
import { wetnessBandKey } from "./controls";
import { smartRoomIcon } from "./entities";
import { roomColor, type RoomInfo } from "./map/map-view";
import { formatWeekdaysMask } from "./sheets";
import type { StringKey } from "./localize";
import type { HassEntity, HomeAssistant } from "./types";

export type ScheduleTarget = "all" | "rooms" | "shortcut";
export type SchedulePreset = "current" | "cleangenius" | "custom";
export type ScheduleAlarmMode = "any" | "armed" | "disarmed";

export interface ScheduleConfig {
  v: 1;
  time: string;
  /** ISO weekdays 1 (Mon) .. 7 (Sun), sorted unique. */
  days: number[];
  target: ScheduleTarget;
  rooms: number[];
  shortcut: number | null;
  floor: string;
  passes: number;
  preset: SchedulePreset;
  cleangenius: string;
  cleangenius_mode: string;
  cleaning_mode: string;
  suction: string;
  wetness: number;
  require_dock: boolean;
  require_floor: boolean;
  alarm_mode: ScheduleAlarmMode;
  bypass_motion: boolean;
}

export interface ScheduleEntry {
  uid: string;
  summary: string;
  enabled: boolean;
  config: ScheduleConfig;
}

export interface RawTodoItem {
  uid?: string;
  summary?: string;
  status?: string;
  description?: string;
}

export interface NextRun {
  entry: ScheduleEntry;
  day: number;
  time: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export type TranslateFn = (key: StringKey, vars?: Record<string, string | number>) => string;

export interface ScheduleHost {
  hass: HomeAssistant;
  vacuum?: HassEntity;
  rooms: RoomInfo[];
  t: TranslateFn;
  st(id?: string): HassEntity | undefined;
  value(id: string): string | undefined;
  scheduleEntity?: string;
  scheduleScript?: string;
  alarmEntity?: string;
  alarmMotionBypassEntity?: string;
  alarmMotionSuspendedEntity?: string;
  schedules: ScheduleEntry[];
  schedulesLoading: boolean;
  scheduleSaving: boolean;
  scheduleDraft?: { uid?: string; enabled: boolean; config: ScheduleConfig };
  confirming?: string;
  confirm(id: string | undefined): void;
  startNewSchedule(): void;
  editSchedule(entry: ScheduleEntry): void;
  cancelScheduleEdit(): void;
  updateScheduleDraft(patch: Partial<ScheduleConfig>): void;
  saveScheduleDraft(): Promise<void>;
  toggleSchedule(entry: ScheduleEntry): Promise<void>;
  deleteSchedule(entry: ScheduleEntry): Promise<void>;
  testSchedule(cfg: ScheduleConfig): Promise<void>;
  toggleSwitch(id: string): void;
}

const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function defaultScheduleConfig(floor = ""): ScheduleConfig {
  return {
    v: 1,
    time: "09:30",
    days: [1, 3, 5],
    target: "all",
    rooms: [],
    shortcut: null,
    floor,
    passes: 1,
    preset: "current",
    cleangenius: "routine_cleaning",
    cleangenius_mode: "vacuum_and_mop",
    cleaning_mode: "sweeping_and_mopping",
    suction: "standard",
    wetness: 16,
    require_dock: true,
    require_floor: true,
    alarm_mode: "any",
    bypass_motion: true,
  };
}

/** Normalizes and validates a raw schedule JSON object into a complete ScheduleConfig. */
export function normalizeScheduleConfig(raw: unknown, fallbackFloor = ""): ScheduleConfig {
  const base = defaultScheduleConfig(fallbackFloor);
  if (!raw || typeof raw !== "object") return base;
  const o = raw as Record<string, any>;
  const time = typeof o.time === "string" && TIME_RE.test(o.time) ? o.time : base.time;
  const days = Array.isArray(o.days)
    ? [...new Set(o.days.map(Number).filter((d) => Number.isInteger(d) && d >= 1 && d <= 7))].sort((a, b) => a - b)
    : base.days;
  const target: ScheduleTarget = o.target === "rooms" || o.target === "shortcut" ? o.target : "all";
  const rooms = Array.isArray(o.rooms) ? [...new Set(o.rooms.map(Number).filter(Number.isFinite))] : [];
  const shortcut = Number.isFinite(Number(o.shortcut)) && o.shortcut !== null && o.shortcut !== "" ? Number(o.shortcut) : null;
  const floor = typeof o.floor === "string" ? o.floor : base.floor;
  const passes = Math.min(3, Math.max(1, Math.round(Number(o.passes) || 1)));
  const preset: SchedulePreset = o.preset === "cleangenius" || o.preset === "custom" ? o.preset : "current";
  const alarm_mode: ScheduleAlarmMode = o.alarm_mode === "armed" || o.alarm_mode === "disarmed" ? o.alarm_mode : "any";
  const wetness = Math.min(32, Math.max(1, Math.round(Number(o.wetness) || base.wetness)));
  return {
    v: 1,
    time,
    days,
    target,
    rooms,
    shortcut,
    floor,
    passes,
    preset,
    cleangenius: typeof o.cleangenius === "string" && o.cleangenius ? o.cleangenius : base.cleangenius,
    cleangenius_mode: typeof o.cleangenius_mode === "string" && o.cleangenius_mode ? o.cleangenius_mode : base.cleangenius_mode,
    cleaning_mode: typeof o.cleaning_mode === "string" && o.cleaning_mode ? o.cleaning_mode : base.cleaning_mode,
    suction: typeof o.suction === "string" && o.suction ? o.suction : base.suction,
    wetness,
    require_dock: o.require_dock !== false,
    require_floor: o.require_floor !== false,
    alarm_mode,
    bypass_motion: o.bypass_motion !== false,
  };
}

/** Parses one `local_todo` item into a ScheduleEntry; ignores non-JSON or malformed items. */
export function parseScheduleItem(item: RawTodoItem, fallbackFloor = ""): ScheduleEntry | undefined {
  if (!item?.uid || !item.description) return undefined;
  try {
    const parsed = JSON.parse(item.description);
    if (!parsed || typeof parsed !== "object" || typeof parsed.time !== "string") return undefined;
    return {
      uid: item.uid,
      summary: item.summary ?? "",
      enabled: item.status !== "completed",
      config: normalizeScheduleConfig(parsed, fallbackFloor),
    };
  } catch {
    return undefined;
  }
}

/** Enabled schedules first, then sorted chronologically by HH:MM. */
export function sortSchedules(entries: ScheduleEntry[]): ScheduleEntry[] {
  return [...entries].sort((a, b) => {
    if (a.enabled !== b.enabled) return a.enabled ? -1 : 1;
    return a.config.time.localeCompare(b.config.time) || a.uid.localeCompare(b.uid);
  });
}

/** Finds the soonest upcoming run across all enabled schedules relative to `now`. */
export function nextScheduledRun(entries: ScheduleEntry[], now = new Date()): NextRun | undefined {
  const curDay = now.getDay() === 0 ? 7 : now.getDay(); // ISO 1..7
  const curMin = now.getHours() * 60 + now.getMinutes();
  let best: { delta: number; run: NextRun } | undefined;
  for (const entry of entries) {
    if (!entry.enabled || !entry.config.days.length) continue;
    const m = TIME_RE.exec(entry.config.time);
    if (!m) continue;
    const schedMin = Number(m[1]) * 60 + Number(m[2]);
    for (const day of entry.config.days) {
      let dayDiff = (day - curDay + 7) % 7;
      if (dayDiff === 0 && schedMin <= curMin) dayDiff = 7;
      const delta = dayDiff * 1440 + (schedMin - curMin);
      if (!best || delta < best.delta) {
        best = {
          delta,
          run: { entry, day, time: entry.config.time, isToday: dayDiff === 0, isTomorrow: dayDiff === 1 },
        };
      }
    }
  }
  return best?.run;
}

/** Formats days into a compact localized string (e.g. "Lun, Mer, Ven" or "Tous les jours"). */
export function formatDays(days: number[], t: TranslateFn): string {
  const sorted = [...days].sort((a, b) => a - b);
  if (sorted.length === 7) return t("schedule.every_day");
  if (sorted.length === 5 && sorted[0] === 1 && sorted[4] === 5) return t("schedule.weekdays");
  if (sorted.length === 2 && sorted[0] === 6 && sorted[1] === 7) return t("schedule.weekends");
  const names = [
    t("schedule.day_1"),
    t("schedule.day_2"),
    t("schedule.day_3"),
    t("schedule.day_4"),
    t("schedule.day_5"),
    t("schedule.day_6"),
    t("schedule.day_7"),
  ];
  return sorted.map((d) => names[d - 1]).filter(Boolean).join(", ");
}

/** Human-readable summary written into the `local_todo` item's title. */
export function buildScheduleSummary(cfg: ScheduleConfig, targetLabel: string, t: TranslateFn): string {
  return `${cfg.time} · ${formatDays(cfg.days, t)} · ${targetLabel}`;
}

/** Lists rooms available on a given floor from the vacuum's `rooms` attribute. */
function roomsForFloor(vacuum: HassEntity | undefined, floor: string): Array<{ id: number; name: string; icon?: string }> {
  const byMap = vacuum?.attributes.rooms;
  if (!byMap || typeof byMap !== "object") return [];
  const rawList: any[] = Array.isArray(byMap)
    ? byMap
    : (floor && Array.isArray(byMap[floor]) ? byMap[floor] : (Object.values(byMap)[0] as any[]) ?? []);
  return rawList
    .filter((r) => Number.isFinite(Number(r.id)))
    .map((r) => {
      const name = String(r.name ?? `#${r.id}`);
      return { id: Number(r.id), name, icon: smartRoomIcon(name, r.icon) };
    });
}

/** Lists saved floor names from the vacuum's `maps` or `rooms` attributes. */
function availableFloors(vacuum: HassEntity | undefined): string[] {
  const maps = vacuum?.attributes.maps;
  if (Array.isArray(maps) && maps.length) {
    return maps.map((m: any) => String(m.custom_name || m.name || "")).filter(Boolean);
  }
  const byMap = vacuum?.attributes.rooms;
  if (byMap && typeof byMap === "object" && !Array.isArray(byMap)) return Object.keys(byMap);
  const sel = vacuum?.attributes.selected_map;
  return sel ? [String(sel)] : [];
}

/** Localized short label for a schedule's cleaning target. */
export function targetDescription(cfg: ScheduleConfig, vacuum: HassEntity | undefined, t: TranslateFn): string {
  if (cfg.target === "rooms") {
    const floorRooms = roomsForFloor(vacuum, cfg.floor);
    const names = cfg.rooms
      .map((id) => floorRooms.find((r) => r.id === id)?.name ?? `#${id}`)
      .filter(Boolean);
    return names.length ? names.join(", ") : t("mode.rooms");
  }
  if (cfg.target === "shortcut" && cfg.shortcut !== null) {
    const shortcuts = Object.values((vacuum?.attributes.shortcuts ?? {}) as Record<string, { id: number; name: string }>);
    const sc = shortcuts.find((s) => Number(s.id) === cfg.shortcut);
    return sc?.name ?? `${t("schedule.target_shortcut")} #${cfg.shortcut}`;
  }
  return t("mode.all");
}

function presetDescription(cfg: ScheduleConfig, t: TranslateFn): string {
  if (cfg.preset === "current") return t("schedule.preset_current");
  if (cfg.preset === "cleangenius") {
    return cfg.cleangenius === "deep_cleaning" ? t("schedule.cg_deep") : t("schedule.cg_routine");
  }
  const modeKey: Record<string, StringKey> = {
    sweeping: "schedule.cm_sweeping",
    mopping: "schedule.cm_mopping",
    sweeping_and_mopping: "schedule.cm_both",
    mopping_after_sweeping: "schedule.cm_after",
  };
  return t(modeKey[cfg.cleaning_mode] ?? "schedule.preset_custom");
}

function wetnessLabel(v: number, t: TranslateFn): string {
  return `${t(wetnessBandKey(v))} · ${v}`;
}

/** Auto-discovers a Dreame planning `local_todo` entity when none is explicitly configured. */
export function discoverScheduleEntity(hass: HomeAssistant, configured?: string): string | undefined {
  if (configured && hass.states[configured]) return configured;
  if (hass.states["todo.dreame_planning"]) return "todo.dreame_planning";
  return Object.keys(hass.states).find((id) => id.startsWith("todo.") && /dreame.*(plan|sched)/i.test(id));
}

export function discoverScheduleScript(hass: HomeAssistant, configured?: string): string | undefined {
  if (configured && hass.states[configured]) return configured;
  if (hass.states["script.dreame_lancer_programmation"]) return "script.dreame_lancer_programmation";
  return Object.keys(hass.states).find((id) => id.startsWith("script.") && /dreame.*(plan|prog|sched)/i.test(id));
}

export function discoverAlarmMotionBypass(hass: HomeAssistant, configured?: string): string | undefined {
  if (configured && hass.states[configured]) return configured;
  if (hass.states["input_boolean.dreame_ignorer_mouvement_si_alarme_active"]) {
    return "input_boolean.dreame_ignorer_mouvement_si_alarme_active";
  }
  return Object.keys(hass.states).find((id) => id.startsWith("input_boolean.") && /dreame.*(ignorer|bypass).*(mouvement|motion)/i.test(id));
}

export function discoverAlarmMotionSuspended(hass: HomeAssistant): string | undefined {
  if (hass.states["input_boolean.dreame_alarme_mouvement_suspendu"]) {
    return "input_boolean.dreame_alarme_mouvement_suspendu";
  }
  return Object.keys(hass.states).find((id) => id.startsWith("input_boolean.") && /dreame.*(suspendu|suspended)/i.test(id));
}

export function discoverAlarmEntity(hass: HomeAssistant, configured?: string): string | undefined {
  if (configured && hass.states[configured]) return configured;
  if (hass.states["alarm_control_panel.alarmo"]) return "alarm_control_panel.alarmo";
  return Object.keys(hass.states).find((id) => id.startsWith("alarm_control_panel."));
}

// ------------------------------------------------------------ sheet UI

const DAY_KEYS: StringKey[] = [
  "schedule.day_1",
  "schedule.day_2",
  "schedule.day_3",
  "schedule.day_4",
  "schedule.day_5",
  "schedule.day_6",
  "schedule.day_7",
];

/** Renders the card's native styled toggle switch (matching controls.ts `.toggle`). */
function schedToggle(checked: boolean, label: string, onClick: (e: Event) => void): TemplateResult {
  return html`<button
    type="button"
    class="toggle ${checked ? "on" : ""}"
    role="switch"
    aria-checked=${checked ? "true" : "false"}
    aria-label=${label}
    @click=${onClick}
  ><span class="toggle-thumb"></span></button>`;
}

/** Renders the Scheduler sheet: either the schedule list or the 4-block guided editor. */
export function scheduleSheet(host: ScheduleHost): TemplateResult {
  const t: TranslateFn = (k, v) => host.t(k, v);
  if (host.scheduleDraft) return scheduleEditor(host, host.scheduleDraft, t);

  const entity = host.scheduleEntity;
  const next = nextScheduledRun(host.schedules);
  const bypassId = host.alarmMotionBypassEntity;
  const bypassSt = host.st(bypassId);
  const bypassOn = bypassId ? (host.value(bypassId) ?? bypassSt?.state) === "on" : false;
  const suspended = host.st(host.alarmMotionSuspendedEntity)?.state === "on";
  const nativeSchedules: any[] = Array.isArray(host.vacuum?.attributes.schedule) ? host.vacuum!.attributes.schedule : [];

  if (!entity) {
    return html`<div class="group">
      <div class="sched-empty">
        <ha-icon icon="mdi:calendar-clock-outline"></ha-icon>
        <div class="sched-empty-title">${t("schedule.not_configured")}</div>
        <div class="muted">${t("schedule.not_configured_hint")}</div>
      </div>
      ${nativeSchedulesSection(host, t, nativeSchedules)}
    </div>`;
  }

  const nextDayText = next
    ? next.isToday
      ? t("schedule.today")
      : next.isTomorrow
        ? t("schedule.tomorrow")
        : t(DAY_KEYS[next.day - 1])
    : "";

  return html`
    <div class="sched-top">
      <div class="sched-next">
        <ha-icon icon=${next ? "mdi:calendar-check-outline" : "mdi:calendar-blank-outline"}></ha-icon>
        <div>
          <div class="sched-next-label">${t(next ? "schedule.next_run" : "schedule.none_active")}</div>
          ${next
            ? html`<div class="sched-next-value">${nextDayText} ${next.time} · ${targetDescription(next.entry.config, host.vacuum, t)}</div>`
            : nothing}
        </div>
      </div>
      <button type="button" class="button primary sched-add" @click=${() => host.startNewSchedule()}>
        <ha-icon icon="mdi:plus"></ha-icon><span>${t("schedule.add")}</span>
      </button>
    </div>

    ${bypassSt && bypassId
      ? html`<div class="group">
          <div class="group-rows">
            <div class="row sched-row">
              <ha-icon class="sched-row-icon" icon="mdi:motion-sensor-off"></ha-icon>
              <div class="sched-row-text">
                <span class="sched-row-label">${t("schedule.global_bypass_title")}</span>
                <span class="sched-row-sub">${t(suspended ? "schedule.bypass_active_now" : "schedule.global_bypass_sub")}</span>
              </div>
              ${schedToggle(bypassOn, t("schedule.global_bypass_title"), () => host.toggleSwitch(bypassId))}
            </div>
          </div>
        </div>`
      : nothing}

    <div class="group">
      ${host.schedulesLoading && !host.schedules.length
        ? html`<div class="empty">${t("map.loading")}</div>`
        : !host.schedules.length
          ? html`<div class="sched-empty">
              <ha-icon icon="mdi:calendar-plus-outline"></ha-icon>
              <div class="sched-empty-title">${t("schedule.empty_title")}</div>
              <div class="muted">${t("schedule.empty_sub")}</div>
            </div>`
          : html`<div class="sched-list">
              ${host.schedules.map((entry) => scheduleCard(host, entry, t))}
            </div>`}
    </div>

    ${nativeSchedulesSection(host, t, nativeSchedules)}
  `;
}

function scheduleCard(host: ScheduleHost, entry: ScheduleEntry, t: TranslateFn): TemplateResult {
  const c = entry.config;
  const target = targetDescription(c, host.vacuum, t);
  const preset = presetDescription(c, t);
  const badges: Array<{ icon: string; text: string }> = [];
  if (c.require_floor && c.floor) badges.push({ icon: "mdi:layers-outline", text: c.floor });
  if (c.passes > 1 && c.target === "rooms") badges.push({ icon: "mdi:repeat", text: `×${c.passes}` });
  if (c.alarm_mode === "armed") badges.push({ icon: "mdi:shield-lock-outline", text: t("schedule.badge_armed") });
  if (c.alarm_mode === "disarmed") badges.push({ icon: "mdi:shield-off-outline", text: t("schedule.badge_disarmed") });
  if (c.bypass_motion && host.alarmEntity) badges.push({ icon: "mdi:motion-sensor-off", text: t("schedule.badge_motion") });

  return html`<div class="sched-card ${entry.enabled ? "" : "disabled"}">
    <div class="sched-card-main" role="button" tabindex="0"
      @click=${() => host.editSchedule(entry)}
      @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); host.editSchedule(entry); } }}>
      <div class="sched-card-head">
        <span class="sched-time">${c.time}</span>
        <div class="sched-days-mini">
          ${[1, 2, 3, 4, 5, 6, 7].map((d) => html`<span class=${c.days.includes(d) ? "on" : ""}>${t(DAY_KEYS[d - 1]).slice(0, 1)}</span>`)}
        </div>
      </div>
      <div class="sched-target">${target} · <span class="muted">${preset}</span></div>
      ${badges.length
        ? html`<div class="sched-badges">
            ${badges.map((b) => html`<span class="sched-badge"><ha-icon icon=${b.icon}></ha-icon>${b.text}</span>`)}
          </div>`
        : nothing}
    </div>
    <div class="sched-card-right">
      ${schedToggle(entry.enabled, `${c.time} ${target}`, (e: Event) => {
        e.stopPropagation();
        void host.toggleSchedule(entry);
      })}
      <button type="button" class="icon-button" aria-label=${t("schedule.edit")} title=${t("schedule.edit")}
        @click=${() => host.editSchedule(entry)}>
        <ha-icon icon="mdi:pencil-outline"></ha-icon>
      </button>
    </div>
  </div>`;
}

function nativeSchedulesSection(host: ScheduleHost, t: TranslateFn, nativeSchedules: any[]): TemplateResult | typeof nothing {
  if (!nativeSchedules.length) return nothing;
  const lang = host.hass.locale?.language || host.hass.language;
  return html`<div class="group">
    <div class="group-title">${t("schedule.native_title")}</div>
    <div class="group-rows">
      ${nativeSchedules.map((s: any, idx: number) => {
        const timeStr = s.time ?? (s.hour !== undefined ? `${String(s.hour ?? 0).padStart(2, "0")}:${String(s.minute ?? 0).padStart(2, "0")}` : `#${idx + 1}`);
        const daysStr = typeof s.repeats === "string" && s.repeats ? formatWeekdaysMask(lang, s.repeats) : "";
        return html`<div class="row sched-row">
          <ha-icon class="sched-row-icon" icon=${s.enabled === false ? "mdi:calendar-remove-outline" : "mdi:cellphone-link"}></ha-icon>
          <div class="sched-row-text">
            <span class="sched-row-label">${timeStr}${daysStr ? ` · ${daysStr}` : ""}</span>
            <span class="sched-row-sub">${t("schedule.native_sub")}</span>
          </div>
          <span class="row-value">${s.enabled === false ? t("common.off") : t("common.on")}</span>
        </div>`;
      })}
    </div>
  </div>`;
}

function scheduleEditor(host: ScheduleHost, draft: { uid?: string; enabled: boolean; config: ScheduleConfig }, t: TranslateFn): TemplateResult {
  const c = draft.config;
  const floors = availableFloors(host.vacuum);
  const activeFloor = c.floor || floors[0] || "";
  const currentFloor = String(host.vacuum?.attributes.selected_map ?? "");
  const hiddenIds = new Set(activeFloor === currentFloor ? host.rooms.filter((r) => r.hidden).map((r) => r.id) : []);
  const floorRooms = roomsForFloor(host.vacuum, activeFloor).filter((r) => !hiddenIds.has(r.id));
  const shortcuts = Object.values((host.vacuum?.attributes.shortcuts ?? {}) as Record<string, { id: number; name: string }>);
  const isMopping = c.cleaning_mode === "mopping" || c.cleaning_mode === "sweeping_and_mopping" || c.cleaning_mode === "mopping_after_sweeping";
  const missingDays = c.days.length === 0;
  const missingRooms = c.target === "rooms" && c.rooms.length === 0;
  const canSave = !host.scheduleSaving && !missingDays && !missingRooms && (c.target !== "shortcut" || c.shortcut !== null);
  const delKey = `sched-del-${draft.uid}`;
  const confirmingDel = host.confirming === delKey;

  const toggleDay = (d: number) => {
    const next = c.days.includes(d) ? c.days.filter((x) => x !== d) : [...c.days, d].sort((a, b) => a - b);
    host.updateScheduleDraft({ days: next });
  };
  const toggleRoom = (id: number) => {
    const next = c.rooms.includes(id) ? c.rooms.filter((x) => x !== id) : [...c.rooms, id];
    host.updateScheduleDraft({ rooms: next, floor: activeFloor });
  };
  const onTimeChange = (e: Event) => {
    const val = (e.target as HTMLInputElement).value;
    if (TIME_RE.test(val)) host.updateScheduleDraft({ time: val });
  };

  return html`
    <div class="sched-ed-bar">
      <button type="button" class="text-button" @click=${() => host.cancelScheduleEdit()}>
        <ha-icon icon="mdi:arrow-left"></ha-icon><span>${t("schedule.back")}</span>
      </button>
      <span class="sched-ed-title">${t(draft.uid ? "schedule.edit_title" : "schedule.new_title")}</span>
    </div>

    <!-- 1. When -->
    <div class="group">
      <div class="group-title">${t("schedule.section_when")}</div>
      <div class="sched-block">
        <div class="sched-time-row">
          <label class="sched-time-label" for="sched-time">${t("schedule.time")}</label>
          <input id="sched-time" class="sched-time-input" type="time" .value=${c.time}
            @input=${onTimeChange} @change=${onTimeChange} />
        </div>
        <div class="sched-days-row" role="group" aria-label=${t("schedule.days")}>
          ${[1, 2, 3, 4, 5, 6, 7].map((d) => html`<button type="button" class="sched-day-btn"
            aria-pressed=${c.days.includes(d) ? "true" : "false"}
            @click=${() => toggleDay(d)}>${t(DAY_KEYS[d - 1])}</button>`)}
        </div>
        <div class="sched-presets">
          <button type="button" class="chip" aria-pressed=${c.days.length === 5 && c.days[0] === 1 && c.days[4] === 5 ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ days: [1, 2, 3, 4, 5] })}>${t("schedule.weekdays")}</button>
          <button type="button" class="chip" aria-pressed=${c.days.length === 2 && c.days[0] === 6 && c.days[1] === 7 ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ days: [6, 7] })}>${t("schedule.weekends")}</button>
          <button type="button" class="chip" aria-pressed=${c.days.length === 7 ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ days: [1, 2, 3, 4, 5, 6, 7] })}>${t("schedule.every_day")}</button>
        </div>
      </div>
    </div>

    <!-- 2. What -->
    <div class="group">
      <div class="group-title">${t("schedule.section_what")}</div>
      <div class="sched-block">
        <div class="sched-seg" role="radiogroup">
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${c.target === "all" ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ target: "all" })}>
            <ha-icon icon="mdi:home-outline"></ha-icon><span>${t("mode.all")}</span>
          </button>
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${c.target === "rooms" ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ target: "rooms", floor: activeFloor })}>
            <ha-icon icon="mdi:floor-plan"></ha-icon><span>${t("mode.rooms")}</span>
          </button>
          ${shortcuts.length
            ? html`<button type="button" class="sched-seg-opt" role="radio" aria-checked=${c.target === "shortcut" ? "true" : "false"}
                @click=${() => host.updateScheduleDraft({ target: "shortcut", shortcut: c.shortcut ?? shortcuts[0].id })}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${t("schedule.target_shortcut")}</span>
              </button>`
            : nothing}
        </div>

        ${floors.length > 1
          ? html`<div class="sched-subrow">
              <span class="muted">${t("schedule.floor")}</span>
              <div class="sched-presets">
                ${floors.map((fl) => html`<button type="button" class="chip" aria-pressed=${activeFloor === fl ? "true" : "false"}
                  @click=${() => host.updateScheduleDraft({ floor: fl, rooms: fl === activeFloor ? c.rooms : [] })}>
                  <ha-icon icon="mdi:layers-outline"></ha-icon><span>${fl}</span>
                </button>`)}
              </div>
            </div>`
          : nothing}

        ${c.target === "rooms"
          ? html`<div class="sched-rooms-grid">
                ${floorRooms.map((r) => {
                  const selected = c.rooms.includes(r.id);
                  return html`<button type="button" class="chip" aria-pressed=${selected ? "true" : "false"}
                    style="--chip-color:${roomColor(r.id)}" @click=${() => toggleRoom(r.id)}>
                    <ha-icon icon=${r.icon || "mdi:home-outline"}></ha-icon><span>${r.name}</span>
                  </button>`;
                })}
              </div>
              <div class="sched-subrow">
                <span class="muted">${t("action.passes")}</span>
                <div class="sched-presets">
                  ${[1, 2, 3].map((p) => html`<button type="button" class="chip" aria-pressed=${c.passes === p ? "true" : "false"}
                    @click=${() => host.updateScheduleDraft({ passes: p })}>×${p}</button>`)}
                </div>
              </div>`
          : nothing}

        ${c.target === "shortcut" && shortcuts.length
          ? html`<div class="sched-rooms-grid">
              ${shortcuts.map((s) => html`<button type="button" class="chip" aria-pressed=${c.shortcut === s.id ? "true" : "false"}
                @click=${() => host.updateScheduleDraft({ shortcut: s.id })}>
                <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${s.name}</span>
              </button>`)}
            </div>`
          : nothing}
      </div>
    </div>

    <!-- 3. How -->
    <div class="group">
      <div class="group-title">${t("schedule.section_how")}</div>
      <div class="sched-block">
        <div class="sched-seg" role="radiogroup">
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${c.preset === "current" ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ preset: "current" })}>
            <span>${t("schedule.preset_current")}</span>
          </button>
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${c.preset === "cleangenius" ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ preset: "cleangenius" })}>
            <span>CleanGenius</span>
          </button>
          <button type="button" class="sched-seg-opt" role="radio" aria-checked=${c.preset === "custom" ? "true" : "false"}
            @click=${() => host.updateScheduleDraft({ preset: "custom" })}>
            <span>${t("schedule.preset_custom")}</span>
          </button>
        </div>

        ${c.preset === "cleangenius"
          ? html`<div class="sched-subrow">
                <div class="sched-presets">
                  <button type="button" class="chip" aria-pressed=${c.cleangenius === "routine_cleaning" ? "true" : "false"}
                    @click=${() => host.updateScheduleDraft({ cleangenius: "routine_cleaning" })}>${t("schedule.cg_routine")}</button>
                  <button type="button" class="chip" aria-pressed=${c.cleangenius === "deep_cleaning" ? "true" : "false"}
                    @click=${() => host.updateScheduleDraft({ cleangenius: "deep_cleaning" })}>${t("schedule.cg_deep")}</button>
                </div>
              </div>
              <div class="sched-subrow">
                <div class="sched-presets">
                  <button type="button" class="chip" aria-pressed=${c.cleangenius_mode === "vacuum_and_mop" ? "true" : "false"}
                    @click=${() => host.updateScheduleDraft({ cleangenius_mode: "vacuum_and_mop" })}>${t("schedule.cm_both")}</button>
                  <button type="button" class="chip" aria-pressed=${c.cleangenius_mode === "mop_after_vacuum" ? "true" : "false"}
                    @click=${() => host.updateScheduleDraft({ cleangenius_mode: "mop_after_vacuum" })}>${t("schedule.cm_after")}</button>
                </div>
              </div>`
          : nothing}

        ${c.preset === "custom"
          ? html`<div class="sched-subrow">
                <span class="muted">${t("schedule.cleaning_mode")}</span>
                <div class="sched-presets">
                  ${([
                    ["sweeping", "schedule.cm_sweeping"],
                    ["mopping", "schedule.cm_mopping"],
                    ["sweeping_and_mopping", "schedule.cm_both"],
                    ["mopping_after_sweeping", "schedule.cm_after"],
                  ] as Array<[string, StringKey]>).map(([val, key]) => html`<button type="button" class="chip"
                    aria-pressed=${c.cleaning_mode === val ? "true" : "false"}
                    @click=${() => host.updateScheduleDraft({ cleaning_mode: val })}>${t(key)}</button>`)}
                </div>
              </div>
              ${c.cleaning_mode !== "mopping"
                ? html`<div class="sched-subrow">
                    <span class="muted">${t("schedule.suction")}</span>
                    <div class="sched-presets">
                      ${([
                        ["quiet", "schedule.suc_quiet"],
                        ["standard", "schedule.suc_standard"],
                        ["strong", "schedule.suc_strong"],
                        ["turbo", "schedule.suc_turbo"],
                      ] as Array<[string, StringKey]>).map(([val, key]) => html`<button type="button" class="chip"
                        aria-pressed=${c.suction === val ? "true" : "false"}
                        @click=${() => host.updateScheduleDraft({ suction: val })}>${t(key)}</button>`)}
                    </div>
                  </div>`
                : nothing}
              ${isMopping
                ? html`<div class="sched-subrow">
                    <span class="muted">${t("schedule.wetness")}</span>
                    <div class="slider sched-slider">
                      <input type="range" min="1" max="32" step="1" .value=${String(c.wetness)}
                        @input=${(e: Event) => host.updateScheduleDraft({ wetness: Number((e.target as HTMLInputElement).value) })} />
                      <span class="slider-value wide">${wetnessLabel(c.wetness, t)}</span>
                    </div>
                  </div>`
                : nothing}`
          : nothing}
      </div>
    </div>

    <!-- 4. Safety & Alarm -->
    <div class="group">
      <div class="group-title">${t("schedule.section_safety")}</div>
      <div class="group-rows">
        <div class="row sched-row">
          <ha-icon class="sched-row-icon" icon="mdi:home-import-outline"></ha-icon>
          <div class="sched-row-text">
            <span class="sched-row-label">${t("schedule.require_dock")}</span>
          </div>
          ${schedToggle(c.require_dock, t("schedule.require_dock"), () => host.updateScheduleDraft({ require_dock: !c.require_dock }))}
        </div>
        ${floors.length > 1
          ? html`<div class="row sched-row">
              <ha-icon class="sched-row-icon" icon="mdi:layers-outline"></ha-icon>
              <div class="sched-row-text">
                <span class="sched-row-label">${t("schedule.require_floor", { floor: activeFloor })}</span>
              </div>
              ${schedToggle(c.require_floor, t("schedule.require_floor", { floor: activeFloor }), () => host.updateScheduleDraft({ require_floor: !c.require_floor }))}
            </div>`
          : nothing}
        ${host.alarmEntity
          ? html`<div class="row sched-row sched-alarm-cond">
                <ha-icon class="sched-row-icon" icon="mdi:shield-home-outline"></ha-icon>
                <div class="sched-row-text">
                  <span class="sched-row-label">${t("schedule.alarm_condition")}</span>
                  <div class="sched-presets">
                    ${([
                      ["any", "schedule.alarm_any"],
                      ["armed", "schedule.alarm_armed"],
                      ["disarmed", "schedule.alarm_disarmed"],
                    ] as Array<[ScheduleAlarmMode, StringKey]>).map(([val, key]) => html`<button type="button" class="chip"
                      aria-pressed=${c.alarm_mode === val ? "true" : "false"}
                      @click=${() => host.updateScheduleDraft({ alarm_mode: val })}>${t(key)}</button>`)}
                  </div>
                </div>
              </div>
              <div class="row sched-row">
                <ha-icon class="sched-row-icon" icon="mdi:motion-sensor-off"></ha-icon>
                <div class="sched-row-text">
                  <span class="sched-row-label">${t("schedule.bypass_motion")}</span>
                  <span class="sched-row-sub">${t("schedule.bypass_motion_sub")}</span>
                </div>
                ${schedToggle(c.bypass_motion, t("schedule.bypass_motion"), () => host.updateScheduleDraft({ bypass_motion: !c.bypass_motion }))}
              </div>`
          : nothing}
      </div>
    </div>

    <!-- Actions -->
    ${missingDays || missingRooms
      ? html`<p class="sched-hint">${t(missingDays ? "schedule.hint_days" : "schedule.hint_rooms")}</p>`
      : nothing}
    <div class="sched-footer">
      <button type="button" class="button primary" ?disabled=${!canSave} @click=${() => host.saveScheduleDraft()}>
        <ha-icon icon="mdi:content-save-outline"></ha-icon><span>${t("schedule.save")}</span>
      </button>
      ${host.scheduleScript
        ? html`<button type="button" class="button" ?disabled=${!canSave} @click=${() => host.testSchedule(c)}>
            <ha-icon icon="mdi:play-outline"></ha-icon><span>${t("schedule.test")}</span>
          </button>`
        : nothing}
      ${draft.uid
        ? confirmingDel
          ? html`<button type="button" class="button" @click=${() => host.confirm(undefined)}>
                <span>${t("common.cancel")}</span>
              </button>
              <button type="button" class="button danger confirming"
                @click=${() => { host.confirm(undefined); void host.deleteSchedule({ uid: draft.uid!, summary: "", enabled: draft.enabled, config: c }); }}>
                <ha-icon icon="mdi:delete-outline"></ha-icon><span>${t("common.confirm")}</span>
              </button>`
          : html`<button type="button" class="button danger" @click=${() => host.confirm(delKey)}>
                <ha-icon icon="mdi:delete-outline"></ha-icon><span>${t("schedule.delete")}</span>
              </button>`
        : nothing}
    </div>
  `;
}
