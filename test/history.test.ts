// Unit tests for the cleaning history: attribute parsing and the map picture of each run.

import { test } from "node:test";
import assert from "node:assert/strict";
import { historyRunsFromAttributes, recoveryMapsFromAttributes, runPicture } from "../src/sheets";

test("keeps only valid cleaning history runs with positive timestamps", () => {
  const runs = historyRunsFromAttributes({
    "12-13 11:00": { timestamp: 1797181220, cleaned_area: "22 m²", completed: true },
    "": { timestamp: 1797181000, cleaned_area: "10 m²" },
    "   ": { timestamp: 1797180000 },
    invalid_zero: { timestamp: 0 },
    invalid_nan: { timestamp: "not-a-number" },
    device_class: "timestamp",
    friendly_name: "Cleaning History",
    empty_obj: {},
  });

  assert.equal(runs.length, 1);
  assert.equal(runs[0].key, "12-13 11:00");
  assert.equal(runs[0].timestamp, 1797181220);
});

test("each run gets the picture of its own start time, whatever the position", () => {
  const url = (index: number, start: number) => `/api/camera_history_map_proxy/camera.robot_map?token=t&index=${index}&v=${start}`;
  // Two runs started in the same minute: one entry in the sensor, two pictures
  const pictures = {
    "1: 12/20 10:00 - Cleaning (Interrupted)": url(1, 1797757240),
    "2: 12/20 10:00 - Cleaning (Interrupted)": url(2, 1797757205),
    "3: 12/19 09:00 - Cleaning (Completed)": url(3, 1797667200),
  };
  assert.equal(runPicture(pictures, 1797757205), url(2, 1797757205));
  assert.equal(runPicture(pictures, 1797667200.4), url(3, 1797667200));
  assert.equal(runPicture(pictures, 1797000000), undefined);
  assert.equal(runPicture({}, 1797667200), undefined);
});

test("recoveryMapsFromAttributes extracts backup snapshots with valid indices", () => {
  const snaps = recoveryMapsFromAttributes({
    "12/25/26 12:20:45: Map2 (Edited)": "/api/camera_recovery_map_proxy/camera.robot_map?token=t&index=2&v=1798197645",
    "12/24/26 20:16:40: Map1 (Original)": "/api/camera_recovery_map_proxy/camera.robot_map?token=t&index=1&v=1798139800",
    "Invalid": "/api/camera_recovery_map_proxy/camera.robot_map?token=t",
    "   ": "/api/camera_recovery_map_proxy/camera.robot_map?index=3",
  });
  assert.equal(snaps.length, 2);
  assert.deepEqual(snaps[0], {
    label: "12/25/26 12:20:45: Map2 (Edited)",
    index: 2,
    url: "/api/camera_recovery_map_proxy/camera.robot_map?token=t&index=2&v=1798197645",
  });
  assert.equal(snaps[1].index, 1);
  assert.deepEqual(recoveryMapsFromAttributes(undefined), []);
});
