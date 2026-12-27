// Unit tests for the map geometry: coordinate conversions, calibration,
// viewport math and, when a real export is in fixtures/, the decoded map
// against the integration's own robot position.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { affineFromCalibration, buildVectorMap, contentToMm, decodeMapPng, mmToContent, pathSvgD, readCarpets, readMapFeatures, roomAt, simplifyRunsPath, zoneAt, zoneFromContent, zoneFromCorners } from "../src/map/model";
import { fitView, rotate, toScreen, toWorld, zoomAt } from "../src/map/viewport";

const vector = buildVectorMap({ pixelSize: 5, layers: [], entities: [], metaData: { rotation: 270 } });

test("mm -> vector content -> mm round trip within the 10 mm grid", () => {
  for (const [x, y] of [[0, 0], [-498, -1], [1234, -5678], [-32000, 32000]]) {
    const [cx, cy] = mmToContent(vector, x, y);
    const [bx, by] = contentToMm(vector, cx, cy);
    assert.ok(Math.abs(bx - x) <= 10 && Math.abs(by - y) <= 10, `${x},${y} -> ${bx},${by}`);
  }
});

test("document rotation is applied counter-clockwise", () => {
  assert.equal(vector.rotation, 90);
  assert.equal(buildVectorMap({ layers: [], metaData: { rotation: 90 } }).rotation, 270);
  assert.equal(buildVectorMap({ layers: [] }).rotation, 0);
});

test("zones are normalised whatever the drag direction", () => {
  const a = mmToContent(vector, 1000, 2000);
  const b = mmToContent(vector, -500, 300);
  assert.deepEqual(zoneFromContent(vector, a, b), [-500, 300, 1000, 2000]);
});

test("resizing keeps the fixed corner and a minimum side", () => {
  assert.deepEqual(zoneFromCorners([0, 0], [1000, -500]), [0, -500, 1000, 0]);
  // Dragged past the fixed corner by less than the minimum: the zone keeps 200 mm on that side
  assert.deepEqual(zoneFromCorners([0, 0], [50, 1000], 200), [0, 0, 200, 1000]);
  assert.deepEqual(zoneFromCorners([0, 0], [-50, 1000], 200), [-200, 0, 0, 1000]);
});

test("zoneAt finds the topmost zone under a point", () => {
  const zones: [number, number, number, number][] = [[0, 0, 1000, 1000], [500, 500, 1500, 1500]];
  assert.equal(zoneAt(zones, [700, 700]), 1);
  assert.equal(zoneAt(zones, [100, 100]), 0);
  assert.equal(zoneAt(zones, [2000, 0]), -1);
});

test("runs on consecutive rows merge into one rectangle", () => {
  const map = buildVectorMap({
    pixelSize: 5,
    layers: [{ type: "segment", metaData: { segmentId: 1 }, compressedPixels: [10, 0, 4, 10, 1, 4, 10, 2, 4, 20, 2, 3] }],
    entities: [],
  });
  assert.equal(map.segments[0].d, "M10 0h4v3h-4zM20 2h3v1h-3z");
  assert.equal(roomAt(map, 11 * 5, 1 * 5), 1);
});

test("calibration points give the integration's affine transform", () => {
  const cal = [
    { vacuum: { x: 0, y: 0 }, map: { x: 930, y: 434 } },
    { vacuum: { x: 1000, y: 0 }, map: { x: 930, y: 514 } },
    { vacuum: { x: 0, y: 1000 }, map: { x: 1010, y: 434 } },
  ];
  const [a, b, c, d, e, f] = affineFromCalibration(cal)!;
  for (const p of cal) {
    assert.ok(Math.abs(a * p.vacuum.x + b * p.vacuum.y + c - p.map.x) < 1e-6);
    assert.ok(Math.abs(d * p.vacuum.x + e * p.vacuum.y + f - p.map.y) < 1e-6);
  }
});

test("rotate by -r undoes rotate by r", () => {
  for (const r of [0, 90, 180, 270]) assert.deepEqual(rotate(rotate([3, -7], r), -r), [3, -7]);
});

test("screen <-> world are inverse and zoom keeps the anchor still", () => {
  const view = fitView({ minX: 0, minY: 0, maxX: 1000, maxY: 500 }, 400, 300);
  const p: [number, number] = [123, 45];
  const back = toScreen(view, 400, toWorld(view, 400, p));
  assert.ok(Math.abs(back[0] - p[0]) < 1e-9 && Math.abs(back[1] - p[1]) < 1e-9);
  const before = toWorld(view, 400, p);
  const zoomed = zoomAt(view, 400, 2, p, 10, 5000);
  const after = toWorld(zoomed, 400, p);
  assert.ok(Math.abs(before[0] - after[0]) < 1e-9 && Math.abs(before[1] - after[1]) < 1e-9);
});

test("empty and single-point path entries are dropped so SVG path data stays valid", () => {
  const map = buildVectorMap({
    pixelSize: 5,
    layers: [],
    entities: [
      { type: "path", points: [10, 20, 30, 40, 30, 40, 50, 60] },
      { type: "path", points: [] },
      { type: "path", points: [70, 80] },
      { type: "path", points: [90, 100, 90, 100] },
      { type: "path", points: [110, 120, 130, 140, 150] },
    ],
  });
  assert.deepEqual(map.paths, [
    [10, 20, 30, 40, 50, 60],
    [110, 120, 130, 140],
  ]);
  assert.equal(pathSvgD(map.paths), "M10 20L30 40 50 60M110 120L130 140");
  // Even if raw degenerate entries reach pathSvgD directly, it never emits "ML" or trailing "L"
  assert.equal(pathSvgD([[], [1, 2], [10, 20, 30, 40]]), "M10 20L30 40");
  assert.equal(pathSvgD([[], [1, 2]]), "");
});

const area = (x0: number, y0: number, x1: number, y1: number) => ({ x0, y0, x1, y1: y0, x2: x1, y2: y1, x3: x0, y3: y1, angle: null });

test("carpets include the detected ones, without those the user ignored", () => {
  const added = area(0, 0, 1000, 500);
  const detected = area(2000, 0, 3000, 800);
  const ignored = area(-3000, 0, -2000, 800);
  const rect = (a: ReturnType<typeof area>) => [a.x0, a.y0, a.x1, a.y1, a.x2, a.y2, a.x3, a.y3];
  assert.deepEqual(readCarpets({ carpets: [added] }), [rect(added)]);
  // The ignored copy comes back slightly rounded
  const attrs = { carpets: [added], detected_carpets: [detected, ignored], deleted_carpets: [area(-2990, 10, -2010, 790)] };
  assert.deepEqual(readCarpets(attrs), [rect(added), rect(detected)]);
  // An ignored area that only touches a carpet doesn't hide it
  assert.deepEqual(readCarpets({ detected_carpets: [detected], deleted_carpets: [area(2900, 0, 4000, 800)] }), [rect(detected)]);
  assert.deepEqual(readCarpets(undefined), []);
  assert.deepEqual(readCarpets({ detected_carpets: null, carpets: "x" }), []);
});

test("readMapFeatures parses 2-point lines, 4-corner areas and ignores invalid entries", () => {
  const f = readMapFeatures({
    passable_thresholds: [{ x0: 100, y0: 200, x1: 300, y1: 400 }],
    impassable_thresholds: [[10, 20, 30, 40]],
    ramps: [{ x0: 0, y0: 0, x1: 500, y1: 0, x2: 500, y2: 300, x3: 0, y3: 300 }],
    curtains: [{ x0: -100, y0: 0, x1: 100, y1: 0 }, { x0: "bad" }, null],
  });
  assert.deepEqual(f.passableThresholds, [{ kind: "line", points: [100, 200, 300, 400] }]);
  assert.deepEqual(f.impassableThresholds, [{ kind: "line", points: [10, 20, 30, 40] }]);
  assert.deepEqual(f.ramps, [{ kind: "area", points: [0, 0, 500, 0, 500, 300, 0, 300] }]);
  assert.deepEqual(f.curtains, [{ kind: "line", points: [-100, 0, 100, 0] }]);
  assert.deepEqual(readMapFeatures(undefined), { passableThresholds: [], impassableThresholds: [], ramps: [], curtains: [] });
});

test("simplifyRunsPath collapses staircases, denoises pinholes, filters small holes, and snaps walls", () => {
  // 20x16 solid room with a 1-cell pinhole, a 3x3 chair-leg hole (area 9 < 55), and an isolated speck
  const roomRuns: Array<[number, number, number]> = [];
  for (let y = 0; y < 16; y++) {
    if (y === 4) {
      roomRuns.push([10, y, 4], [15, y, 15]); // 1-cell pinhole at x=14
    } else if (y >= 8 && y < 11) {
      roomRuns.push([10, y, 8], [21, y, 9]); // 3x3 chair leg hole at x=18..20
    } else {
      roomRuns.push([10, y, 20]);
    }
  }
  roomRuns.push([50, 50, 1]); // isolated speck
  const smooth = simplifyRunsPath(roomRuns, { denoise: true, epsilon: 2.2, minArea: 12, minHoleArea: 55, cornerRadius: 0 });
  assert.equal((smooth.match(/Z/g) ?? []).length, 1, "pinhole, chair-leg hole, and speck removed -> 1 clean loop");
  assert.equal((smooth.match(/L/g) ?? []).length, 3, "rectangle has 4 corners (M + 3 L)");

  // Rounded corners emit Q commands while keeping 1 clean loop
  const rounded = simplifyRunsPath(roomRuns, { denoise: true, epsilon: 2.2, minArea: 12, minHoleArea: 55, cornerRadius: 1.0 });
  assert.equal((rounded.match(/Z/g) ?? []).length, 1);
  assert.ok((rounded.match(/Q/g) ?? []).length >= 4, "rounded rectangle emits quadratic Bezier corners");

  // Slightly crooked 1-cell drifted wall snaps cleanly into an axis-aligned rectangle
  const drifted: Array<[number, number, number]> = [];
  for (let y = 0; y < 20; y++) {
    const shift = y < 10 ? 0 : 1;
    drifted.push([shift, y, 40]);
  }
  const snapped = simplifyRunsPath(drifted, { denoise: true, epsilon: 2.2, minArea: 12, cornerRadius: 0, snapOrtho: true });
  assert.equal((snapped.match(/L/g) ?? []).length, 3, "drifted wall snaps into a crisp 4-corner rectangle");

  // Diagonal staircase (30 steps) simplifies dramatically compared to raw pixel runs
  const diagRuns: Array<[number, number, number]> = [];
  for (let i = 0; i < 30; i++) diagRuns.push([i, i, 8]);
  const diagRaw = buildVectorMap({ pixelSize: 5, layers: [{ type: "segment", metaData: { segmentId: 1 }, compressedPixels: diagRuns.flat() }], entities: [] });
  assert.ok(diagRaw.segments[0].smoothD.length < diagRaw.segments[0].d.length / 2, "staircase path shrinks dramatically");

  // Room with a real 10x10 architectural island (area 100 >= 55) keeps 2 loops (outer + inner hole)
  const islandRuns: Array<[number, number, number]> = [];
  for (let y = 0; y < 30; y++) {
    if (y >= 10 && y < 20) islandRuns.push([0, y, 10], [20, y, 10]);
    else islandRuns.push([0, y, 30]);
  }
  const withHole = simplifyRunsPath(islandRuns, { denoise: true, epsilon: 2.2, minArea: 12, minHoleArea: 55, cornerRadius: 0 });
  assert.equal((withHole.match(/Z/g) ?? []).length, 2, "real architectural pillar/island preserved as a hole loop");

  // smoothFloor stays empty when all floor belongs to rooms (no drifting background polygon)
  const mapWithNoiseWalls = buildVectorMap({
    pixelSize: 5,
    layers: [
      { type: "segment", metaData: { segmentId: 1 }, compressedPixels: roomRuns.flat() },
      { type: "wall", compressedPixels: [18, 9, 2, 18, 10, 2, 22, 6, 1] }, // noisy chair-leg wall pixels
    ],
    entities: [],
  });
  assert.equal(mapWithNoiseWalls.smoothFloor, "", "unsegmented smoothFloor is empty when all floor is segmented");
  assert.equal((mapWithNoiseWalls.segments[0].smoothD.match(/Z/g) ?? []).length, 1, "segment polygon has 1 crisp loop without chair-leg holes");
});

// ------------------------------------------------------------ real export (local only)

const dir = "fixtures";
const json = existsSync(dir) ? readdirSync(dir).find((f) => /^dreame-.*\d\.json$/.test(f) && readFileSync(`${dir}/${f}`, "utf8").includes('"script_version": 2')) : undefined;
const png = json ? readdirSync(dir).find((f) => f.startsWith(json.replace(/\.json$/, "")) && f.includes("map_data")) : undefined;

test("decoded map puts the robot where the integration says", { skip: !png && "no local export" }, async () => {
  const model = await decodeMapPng(new Uint8Array(readFileSync(`${dir}/${png}`)));
  const data = JSON.parse(readFileSync(`${dir}/${json}`, "utf8"));
  const robot = data.devices.find((d: any) => d.integrations.includes("dreame_vacuum"));
  const cam = robot.entities.find((e: any) => e.domain === "camera" && e.translation_key === "map");
  const pos = cam.attributes.vacuum_position;
  const [x, y] = contentToMm(model, model.robot!.x, model.robot!.y);
  assert.ok(Math.abs(x - pos.x) <= 10 && Math.abs(y - pos.y) <= 10, `robot ${x},${y} vs ${pos.x},${pos.y}`);
  // Every room's label point lies inside that room
  for (const s of model.segments) assert.equal(roomAt(model, s.mid[0], s.mid[1]), s.id, `room ${s.id}`);
});
