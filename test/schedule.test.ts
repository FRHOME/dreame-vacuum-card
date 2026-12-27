import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildScheduleSummary,
  defaultScheduleConfig,
  discoverAlarmEntity,
  discoverAlarmMotionBypass,
  discoverAlarmMotionSuspended,
  discoverScheduleEntity,
  discoverScheduleScript,
  formatDays,
  nextScheduledRun,
  normalizeScheduleConfig,
  parseScheduleItem,
  scheduleSheet,
  sortSchedules,
  type ScheduleConfig,
  type ScheduleEntry,
  type ScheduleHost,
} from "../src/schedule";
import { wetnessBandKey } from "../src/controls";
import type { HomeAssistant } from "../src/types";

const fakeT = (k: string) =>
  ({
    "schedule.every_day": "Every day",
    "schedule.weekdays": "Weekdays",
    "schedule.weekends": "Weekends",
    "schedule.day_1": "Mon",
    "schedule.day_2": "Tue",
    "schedule.day_3": "Wed",
    "schedule.day_4": "Thu",
    "schedule.day_5": "Fri",
    "schedule.day_6": "Sat",
    "schedule.day_7": "Sun",
  } as Record<string, string>)[k] ?? k;

test("parseScheduleItem validates JSON, defaults fields, and ignores malformed items", () => {
  assert.equal(parseScheduleItem({ uid: "1", description: "plain text" }), undefined);
  assert.equal(parseScheduleItem({ uid: "2", description: "{}" }), undefined);
  const entry = parseScheduleItem({
    uid: "abc",
    summary: "09:30 · Weekdays · Kitchen",
    status: "needs_action",
    description: JSON.stringify({ time: "09:30", days: [5, 1, 3, 1, 9], target: "rooms", rooms: [5, 7], passes: 9, wetness: 99 }),
  });
  assert.ok(entry);
  assert.equal(entry.enabled, true);
  assert.deepEqual(entry.config.days, [1, 3, 5]);
  assert.equal(entry.config.passes, 3);
  assert.equal(entry.config.wetness, 32);
  assert.equal(entry.config.require_dock, true);
  assert.equal(entry.config.bypass_motion, true);

  const disabled = parseScheduleItem({
    uid: "def",
    status: "completed",
    description: JSON.stringify({ time: "14:00", days: [6, 7] }),
  });
  assert.equal(disabled?.enabled, false);
});

test("nextScheduledRun picks the soonest upcoming enabled run across week boundaries", () => {
  const entries = [
    { uid: "off", summary: "", enabled: false, config: { ...defaultScheduleConfig(), time: "08:00", days: [1, 2, 3, 4, 5, 6, 7] } },
    { uid: "mon", summary: "", enabled: true, config: { ...defaultScheduleConfig(), time: "09:30", days: [1, 3, 5] } },
    { uid: "sun", summary: "", enabled: true, config: { ...defaultScheduleConfig(), time: "18:00", days: [7] } },
  ];
  // Sunday 2026-12-27 at 10:00 -> Sunday 18:00 today
  const sunMorning = new Date(2026, 11, 27, 10, 0);
  const r1 = nextScheduledRun(entries, sunMorning);
  assert.equal(r1?.entry.uid, "sun");
  assert.equal(r1?.isToday, true);
  assert.equal(r1?.isTomorrow, false);

  // Sunday 2026-12-27 at 19:00 -> Monday 09:30 tomorrow
  const sunEvening = new Date(2026, 11, 27, 19, 0);
  const r2 = nextScheduledRun(entries, sunEvening);
  assert.equal(r2?.entry.uid, "mon");
  assert.equal(r2?.day, 1);
  assert.equal(r2?.isTomorrow, true);
});

test("sortSchedules puts enabled items first, then chronological by time", () => {
  const sorted = sortSchedules([
    { uid: "b", summary: "", enabled: false, config: { ...defaultScheduleConfig(), time: "07:00" } },
    { uid: "c", summary: "", enabled: true, config: { ...defaultScheduleConfig(), time: "15:00" } },
    { uid: "a", summary: "", enabled: true, config: { ...defaultScheduleConfig(), time: "08:30" } },
  ]);
  assert.deepEqual(sorted.map((s) => s.uid), ["a", "c", "b"]);
});

test("formatDays and buildScheduleSummary format presets and custom days cleanly", () => {
  assert.equal(formatDays([1, 2, 3, 4, 5, 6, 7], fakeT as any), "Every day");
  assert.equal(formatDays([1, 2, 3, 4, 5], fakeT as any), "Weekdays");
  assert.equal(formatDays([6, 7], fakeT as any), "Weekends");
  assert.equal(formatDays([1, 4], fakeT as any), "Mon, Thu");
  assert.equal(
    buildScheduleSummary(normalizeScheduleConfig({ time: "10:15", days: [1, 3, 5] }), "Cuisine", fakeT as any),
    "10:15 · Mon, Wed, Fri · Cuisine",
  );
});

test("auto-discovery helpers find Dreame planning entities cleanly", () => {
  const hass = {
    states: {
      "todo.dreame_planning": { entity_id: "todo.dreame_planning", state: "1", attributes: {} },
      "script.dreame_lancer_programmation": { entity_id: "script.dreame_lancer_programmation", state: "off", attributes: {} },
      "input_boolean.dreame_ignorer_mouvement_si_alarme_active": { entity_id: "input_boolean.dreame_ignorer_mouvement_si_alarme_active", state: "on", attributes: {} },
      "input_boolean.dreame_alarme_mouvement_suspendu": { entity_id: "input_boolean.dreame_alarme_mouvement_suspendu", state: "off", attributes: {} },
      "alarm_control_panel.alarmo": { entity_id: "alarm_control_panel.alarmo", state: "disarmed", attributes: {} },
    },
  } as unknown as HomeAssistant;
  assert.equal(discoverScheduleEntity(hass), "todo.dreame_planning");
  assert.equal(discoverScheduleScript(hass), "script.dreame_lancer_programmation");
  assert.equal(discoverAlarmMotionBypass(hass), "input_boolean.dreame_ignorer_mouvement_si_alarme_active");
  assert.equal(discoverAlarmMotionSuspended(hass), "input_boolean.dreame_alarme_mouvement_suspendu");
  assert.equal(discoverAlarmEntity(hass), "alarm_control_panel.alarmo");
  assert.equal(wetnessBandKey(4), "wetness.dry");
  assert.equal(wetnessBandKey(16), "wetness.moist");
  assert.equal(wetnessBandKey(28), "wetness.wet");
});

/** Collects all static template strings from a Lit TemplateResult tree for markup assertions. */
function collectStrings(val: unknown, out: string[] = []): string[] {
  if (!val || typeof val !== "object") return out;
  if (Array.isArray(val)) {
    for (const v of val) collectStrings(v, out);
    return out;
  }
  const o = val as Record<string, unknown>;
  if (Array.isArray(o.strings)) out.push(...(o.strings as string[]));
  if (Array.isArray(o.values)) collectStrings(o.values, out);
  return out;
}

class StrictHost implements ScheduleHost {
  private _tag = "fr";
  hass = { states: {}, language: "fr", locale: { language: "fr" } } as unknown as HomeAssistant;
  rooms = [
    { id: 1, name: "Toilettes", icon: "mdi:toilet", hidden: false },
    { id: 4, name: "Pièce 4", icon: "mdi:home-outline", hidden: true },
    { id: 5, name: "Cuisine", icon: "mdi:chef-hat", hidden: false },
    { id: 7, name: "Séjour", icon: "mdi:sofa-outline", hidden: false },
  ];
  vacuum = {
    entity_id: "vacuum.dreame_l40_ultra_ae",
    state: "docked",
    attributes: {
      selected_map: "Niveau 0",
      maps: [{ id: 1, name: "Niveau 0" }, { id: 3, name: "Niveau 1" }],
      rooms: {
        "Niveau 0": [
          { id: 1, name: "Toilettes", icon: "mdi:home-outline" },
          { id: 4, name: "Pièce 4", icon: "mdi:home-outline" },
          { id: 5, name: "Cuisine", icon: "mdi:chef-hat" },
          { id: 7, name: "Séjour", icon: "mdi:sofa-outline" },
        ],
      },
      shortcuts: { "32": { id: 32, name: "Après repas" } },
      schedule: [{ time: "08:00", repeats: "0111110", enabled: true }],
    },
    last_changed: "",
    last_updated: "",
  };
  scheduleEntity = "todo.dreame_planning";
  scheduleScript = "script.dreame_lancer_programmation";
  alarmEntity = "alarm_control_panel.alarmo";
  alarmMotionBypassEntity = "input_boolean.dreame_ignorer_mouvement_si_alarme_active";
  alarmMotionSuspendedEntity = "input_boolean.dreame_alarme_mouvement_suspendu";
  schedules: ScheduleEntry[] = [];
  schedulesLoading = false;
  scheduleSaving = false;
  scheduleDraft?: { uid?: string; enabled: boolean; config: ScheduleConfig };
  confirming?: string;
  t(key: string) {
    if (!this || !this._tag) throw new TypeError("Unbound host.t() call!");
    return fakeT(key);
  }
  st(id?: string) {
    if (!id) return undefined;
    return { entity_id: id, state: "on", attributes: {}, last_changed: "", last_updated: "" };
  }
  value(id: string) {
    return id ? "on" : undefined;
  }
  confirm(id: string | undefined) {
    this.confirming = id;
  }
  startNewSchedule() {}
  editSchedule() {}
  cancelScheduleEdit() {}
  updateScheduleDraft() {}
  async saveScheduleDraft() {}
  async toggleSchedule() {}
  async deleteSchedule() {}
  async testSchedule() {}
  toggleSwitch() {}
}

test("scheduleSheet renders every list and editor state with strict `this` binding and valid toggle markup", () => {
  const host = new StrictHost();
  const baseCfg = defaultScheduleConfig("Niveau 0");

  // 1. Empty list
  const emptyHtml = collectStrings(scheduleSheet(host)).join(" ");
  assert.ok(emptyHtml.includes("toggle-thumb"), "global bypass toggle uses .toggle-thumb");
  assert.ok(!emptyHtml.includes('class="switch"'), "no broken .switch class");

  // 2. Populated list (enabled + disabled + native schedule)
  host.schedules = [
    { uid: "u1", summary: "", enabled: true, config: { ...baseCfg, target: "rooms", rooms: [5, 7], preset: "custom", cleaning_mode: "sweeping_and_mopping" } },
    { uid: "u2", summary: "", enabled: false, config: { ...baseCfg, target: "shortcut", shortcut: 32, preset: "cleangenius" } },
  ];
  const listHtml = collectStrings(scheduleSheet(host)).join(" ");
  assert.ok(listHtml.includes("sched-card"));
  assert.ok(listHtml.includes("toggle-thumb"));
  assert.ok(!listHtml.includes('class="switch"'));

  // 3. Editor across all targets and presets (specifically exercises wetnessLabel, rooms, cleangenius, custom, shortcut, delete)
  const drafts: ScheduleConfig[] = [
    { ...baseCfg, target: "all", preset: "current" },
    { ...baseCfg, target: "rooms", rooms: [5, 7], preset: "cleangenius" },
    { ...baseCfg, target: "rooms", rooms: [5], preset: "custom", cleaning_mode: "sweeping_and_mopping", wetness: 24 },
    { ...baseCfg, target: "shortcut", shortcut: 32, preset: "custom", cleaning_mode: "sweeping" },
  ];
  for (const cfg of drafts) {
    host.scheduleDraft = { uid: "u1", enabled: true, config: cfg };
    const edHtml = collectStrings(scheduleSheet(host)).join(" ");
    assert.ok(edHtml.includes("toggle-thumb"), "editor toggles use .toggle-thumb");
    assert.ok(edHtml.includes("sched-seg"), "editor uses dedicated .sched-seg controls");
    assert.ok(!edHtml.includes('class="switch"'), "no broken .switch class in editor");
    assert.ok(!edHtml.includes("slider-control"), "no broken .slider-control class in editor");
  }

  // 4. Validation hint renders when no days or no rooms are selected, and confirm delete shows Cancel + Confirm
  host.scheduleDraft = { uid: "u1", enabled: true, config: { ...baseCfg, target: "rooms", rooms: [] } };
  host.confirm("sched-del-u1");
  const hintHtml = collectStrings(scheduleSheet(host)).join(" ");
  assert.ok(hintHtml.includes("sched-hint"), "inline validation hint shown when rooms empty");
  assert.ok(hintHtml.includes("confirming"), "delete confirmation state renders cleanly");
});
