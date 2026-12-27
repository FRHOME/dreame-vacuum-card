import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildScheduleSummary,
  defaultScheduleConfig,
  discoverAlarmEntity,
  discoverAlarmMotionBypass,
  discoverScheduleEntity,
  discoverScheduleScript,
  formatDays,
  nextScheduledRun,
  normalizeScheduleConfig,
  parseScheduleItem,
  sortSchedules,
} from "../src/schedule";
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
      "alarm_control_panel.alarmo": { entity_id: "alarm_control_panel.alarmo", state: "disarmed", attributes: {} },
    },
  } as unknown as HomeAssistant;
  assert.equal(discoverScheduleEntity(hass), "todo.dreame_planning");
  assert.equal(discoverScheduleScript(hass), "script.dreame_lancer_programmation");
  assert.equal(discoverAlarmMotionBypass(hass), "input_boolean.dreame_ignorer_mouvement_si_alarme_active");
  assert.equal(discoverAlarmEntity(hass), "alarm_control_panel.alarmo");
});
