// Map model: decoding and geometry of the robot's map.
//
// The card draws one of two kinds of map:
// - "vector": the Valetudo document that dreame-vacuum embeds in the PNG of
//   camera.<name>_map_data (a zTXt chunk named "ValetudoMap", zlib JSON).
//   Content coordinates are the document's own centimetre grid ("vcm"):
//     vx = (x_mm + 32768) / 10,  vy = 6554 - (y_mm + 32768) / 10
//   Pixel layers are in grid cells of `pixelSize` vcm.
// - "image": the rendered PNG of camera.<name>_map, with the integration's
//   calibration_points (3 robot points in mm and their pixels). Content
//   coordinates are image pixels.

import type { Point, Zone } from "../types";

export type Box = { minX: number; minY: number; maxX: number; maxY: number };
export type Vec = [number, number];

export interface Segment {
  id: number;
  name?: string;
  /** Exact SVG path in grid cells (pixel runs). */
  d: string;
  /** Simplified polygonal SVG path in grid cells (denoised + Douglas-Peucker). */
  smoothD: string;
  /** Rows of runs in grid cells: y -> [[x, length], ...]. */
  rows: Map<number, Array<[number, number]>>;
  /** Label position in content coordinates. */
  mid: Vec;
  /** Size in content units, for deciding what fits in a label. */
  size: Vec;
}

export interface Pose {
  x: number;
  y: number;
  /** Degrees clockwise from up, in content orientation. */
  angle: number;
}

export interface VectorMap {
  kind: "vector";
  pixelSize: number;
  rotation: number;
  floor: string;
  walls: string;
  /** Simplified polygonal floor and wall SVG paths (grid cells, evenodd). */
  smoothFloor: string;
  smoothWalls: string;
  segments: Segment[];
  robot?: Pose;
  charger?: Pose;
  /** Polylines in content coordinates. */
  paths: number[][];
  noGo: number[][];
  noMop: number[][];
  virtualWalls: number[][];
  activeZones: number[][];
  bounds: Box;
}

export interface ImageRoom {
  id: number;
  /** Bounding box in mm. */
  box: Zone;
  /** Label position in content (pixel) coordinates. */
  mid: Vec;
}

export interface ImageMap {
  kind: "image";
  url: string;
  width: number;
  height: number;
  rotation: 0;
  /** mm -> pixel affine: [a, b, c, d, e, f] for px = a x + b y + c, py = d x + e y + f. */
  affine: number[];
  rooms: ImageRoom[];
  robot?: Pose;
  charger?: Pose;
  bounds: Box;
}

export type MapModel = VectorMap | ImageMap;

// ------------------------------------------------------------ projections

const HALF = 32768;
const VMAX = 6554;

/** Robot millimetres -> content coordinates of the model. */
export function mmToContent(model: MapModel, x: number, y: number): Vec {
  if (model.kind === "vector") return [(x + HALF) / 10, VMAX - (y + HALF) / 10];
  const [a, b, c, d, e, f] = model.affine;
  return [a * x + b * y + c, d * x + e * y + f];
}

/** Content coordinates -> robot millimetres (rounded, as the services expect). */
export function contentToMm(model: MapModel, cx: number, cy: number): Point {
  if (model.kind === "vector") return [Math.round(cx * 10 - HALF), Math.round((VMAX - cy) * 10 - HALF)];
  const [a, b, c, d, e, f] = model.affine;
  const det = a * e - b * d;
  if (!det) return [0, 0];
  const px = cx - c;
  const py = cy - f;
  return [Math.round((e * px - b * py) / det), Math.round((a * py - d * px) / det)];
}

/** A zone in mm as a polygon in content coordinates. */
export function zoneToContent(model: MapModel, z: Zone): number[] {
  const corners: Vec[] = [[z[0], z[1]], [z[2], z[1]], [z[2], z[3]], [z[0], z[3]]];
  return corners.flatMap(([x, y]) => mmToContent(model, x, y));
}

/** Two content points (opposite corners) to a normalised zone in mm. */
export function zoneFromContent(model: MapModel, a: Vec, b: Vec): Zone {
  const p = contentToMm(model, a[0], a[1]);
  const q = contentToMm(model, b[0], b[1]);
  return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])];
}

/** Zone between a fixed corner and a moving one (mm), each side at least `min` mm, growing toward the moving corner. */
export function zoneFromCorners(fixed: Point, moving: Point, min = 0): Zone {
  const side = (f: number, m: number) => (Math.abs(m - f) >= min ? m : f + (m >= f ? min : -min));
  const x = side(fixed[0], moving[0]);
  const y = side(fixed[1], moving[1]);
  return [Math.min(fixed[0], x), Math.min(fixed[1], y), Math.max(fixed[0], x), Math.max(fixed[1], y)];
}

/** Index of the topmost zone containing a point (mm), or -1. */
export function zoneAt(zones: Zone[], p: Point): number {
  for (let i = zones.length - 1; i >= 0; i--) {
    const z = zones[i];
    if (p[0] >= z[0] && p[0] <= z[2] && p[1] >= z[1] && p[1] <= z[3]) return i;
  }
  return -1;
}

// ------------------------------------------------------------ calibration

/** Solves the mm -> pixel affine transform from three calibration points. */
export function affineFromCalibration(points: Array<{ vacuum: { x: number; y: number }; map: { x: number; y: number } }>): number[] | undefined {
  if (!Array.isArray(points) || points.length < 3) return undefined;
  const [p0, p1, p2] = points;
  const m = [
    [p0.vacuum.x, p0.vacuum.y, 1],
    [p1.vacuum.x, p1.vacuum.y, 1],
    [p2.vacuum.x, p2.vacuum.y, 1],
  ];
  const det3 = (k: number[][]) =>
    k[0][0] * (k[1][1] * k[2][2] - k[1][2] * k[2][1]) -
    k[0][1] * (k[1][0] * k[2][2] - k[1][2] * k[2][0]) +
    k[0][2] * (k[1][0] * k[2][1] - k[1][1] * k[2][0]);
  const D = det3(m);
  if (!D) return undefined;
  const solve = (r: number[]) =>
    [0, 1, 2].map((col) => det3(m.map((row, i) => row.map((v, j) => (j === col ? r[i] : v)))) / D);
  const [a, b, c] = solve([p0.map.x, p1.map.x, p2.map.x]);
  const [d, e, f] = solve([p0.map.y, p1.map.y, p2.map.y]);
  return [a, b, c, d, e, f];
}

// ------------------------------------------------------------ PNG and zTXt

/** Finds the tEXt or zTXt chunk named `keyword` in a PNG file. */
function readTextChunk(bytes: Uint8Array, keyword: string): { data: Uint8Array; compressed: boolean } | undefined {
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let i = 0; i < 8; i++) if (bytes[i] !== sig[i]) throw new Error("Not a PNG image");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let pos = 8;
  while (pos + 8 <= bytes.length) {
    const length = view.getUint32(pos);
    const type = String.fromCharCode(...bytes.subarray(pos + 4, pos + 8));
    const body = bytes.subarray(pos + 8, pos + 8 + length);
    pos += 12 + length;
    if (type === "IEND") break;
    if (type !== "zTXt" && type !== "tEXt") continue;
    const nul = body.indexOf(0);
    if (nul < 0 || String.fromCharCode(...body.subarray(0, nul)) !== keyword) continue;
    return type === "zTXt" ? { data: body.subarray(nul + 2), compressed: true } : { data: body.subarray(nul + 1), compressed: false };
  }
  return undefined;
}

/** Decompresses zlib data with the browser's DecompressionStream. */
async function inflate(data: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** PNG bytes of camera.*_map_data -> vector map model. */
export async function decodeMapPng(bytes: Uint8Array): Promise<VectorMap> {
  const chunk = readTextChunk(bytes, "ValetudoMap");
  if (!chunk) throw new Error("No ValetudoMap data in the image");
  const raw = chunk.compressed ? await inflate(chunk.data) : chunk.data;
  return buildVectorMap(JSON.parse(new TextDecoder().decode(raw)));
}

// ------------------------------------------------------------ vector model

interface ValetudoLayer {
  type: string;
  compressedPixels?: number[];
  pixels?: number[];
  metaData?: { segmentId?: number | string; name?: string | null };
}

interface ValetudoEntity {
  type: string;
  points: number[];
  metaData?: { angle?: number };
}

type Run = [number, number, number];

/** Horizontal pixel runs [x, y, length] of a layer, from compressedPixels or plain pixels. */
function layerRuns(layer: ValetudoLayer): Run[] {
  const runs: Run[] = [];
  const c = layer.compressedPixels;
  if (Array.isArray(c) && c.length) {
    for (let i = 0; i + 2 < c.length; i += 3) if (c[i + 2] > 0) runs.push([c[i], c[i + 1], c[i + 2]]);
    return runs;
  }
  const p = layer.pixels;
  if (!Array.isArray(p)) return runs;
  const pts: Vec[] = [];
  for (let i = 0; i + 1 < p.length; i += 2) pts.push([p[i], p[i + 1]]);
  pts.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  for (const [x, y] of pts) {
    const last = runs[runs.length - 1];
    if (last && last[1] === y && last[0] + last[2] === x) last[2]++;
    else if (!(last && last[1] === y && x < last[0] + last[2])) runs.push([x, y, 1]);
  }
  return runs;
}

/**
 * SVG path of a layer's runs, in grid cells. Runs with the same start and length on
 * consecutive rows become one rectangle: rooms are mostly blocks, so the path shrinks
 * several times while covering exactly the same cells.
 */
function runsPath(runs: Run[]): string {
  const sorted = [...runs].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  const open = new Map<string, { x: number; y: number; n: number; h: number }>();
  const rects: Array<{ x: number; y: number; n: number; h: number }> = [];
  for (const [x, y, n] of sorted) {
    const key = `${x}:${n}`;
    const rect = open.get(key);
    if (rect && rect.y + rect.h === y) rect.h++;
    else {
      const next = { x, y, n, h: 1 };
      open.set(key, next);
      rects.push(next);
    }
  }
  return rects.map((r) => `M${r.x} ${r.y}h${r.n}v${r.h}h${-r.n}z`).join("");
}

// ------------------------------------------------------------ simplified vector polygons

/** Packs integer grid vertex (x, y) into a single safe JS integer key. */
const vkey = (x: number, y: number) => (x + 32768) * 65536 + (y + 32768);

/** Squared perpendicular distance from point p to segment a-b. */
function distSqToSeg(p: Vec, a: Vec, b: Vec): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2;
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq));
  const px = a[0] + t * dx;
  const py = a[1] + t * dy;
  return (p[0] - px) ** 2 + (p[1] - py) ** 2;
}

/** Ramer-Douglas-Peucker simplification for an open polyline. */
function rdpOpen(pts: Vec[], epsSq: number): Vec[] {
  if (pts.length <= 2) return pts;
  const first = pts[0];
  const last = pts[pts.length - 1];
  let maxD = -1;
  let maxIdx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = distSqToSeg(pts[i], first, last);
    if (d > maxD) {
      maxD = d;
      maxIdx = i;
    }
  }
  if (maxD > epsSq) {
    const left = rdpOpen(pts.slice(0, maxIdx + 1), epsSq);
    const right = rdpOpen(pts.slice(maxIdx), epsSq);
    return [...left.slice(0, -1), ...right];
  }
  return [first, last];
}

/** Removes consecutive collinear vertices from a closed polygon loop. */
function dropCollinear(pts: Vec[]): Vec[] {
  const n = pts.length;
  if (n < 3) return pts;
  const out: Vec[] = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const cross = (curr[0] - prev[0]) * (next[1] - curr[1]) - (curr[1] - prev[1]) * (next[0] - curr[0]);
    if (cross !== 0) out.push(curr);
  }
  return out;
}

/** Simplifies a closed polygon loop using two-pass RDP across the farthest vertex pair. */
function simplifyLoop(raw: Vec[], epsilon: number): Vec[] {
  const pts = dropCollinear(raw);
  if (pts.length <= 4 || epsilon <= 0) return pts;
  let split = 1;
  let bestD = -1;
  for (let i = 1; i < pts.length; i++) {
    const d = (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2;
    if (d > bestD) {
      bestD = d;
      split = i;
    }
  }
  const epsSq = epsilon * epsilon;
  const a = rdpOpen(pts.slice(0, split + 1), epsSq);
  const b = rdpOpen([...pts.slice(split), pts[0]], epsSq);
  const merged = dropCollinear([...a.slice(0, -1), ...b.slice(0, -1)]);
  return merged.length >= 3 ? merged : pts;
}

/** Signed area of a closed polygon (shoelace formula: >0 outer CW in Y-down, <0 interior hole CCW). */
function signedPolygonArea(pts: Vec[]): number {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    sum += x1 * y2 - x2 * y1;
  }
  return sum / 2;
}

/** Removes consecutive duplicate points and near-collinear/foldback vertices. */
function cleanPolygon(pts: Vec[], minSeg = 0.5): Vec[] {
  const dedup: Vec[] = [];
  for (const p of pts) {
    const prev = dedup[dedup.length - 1];
    if (!prev || Math.hypot(p[0] - prev[0], p[1] - prev[1]) >= minSeg) dedup.push([p[0], p[1]]);
  }
  while (dedup.length > 1 && Math.hypot(dedup[0][0] - dedup[dedup.length - 1][0], dedup[0][1] - dedup[dedup.length - 1][1]) < minSeg) {
    dedup.pop();
  }
  if (dedup.length < 3) return dedup;
  const out: Vec[] = [];
  const n = dedup.length;
  for (let i = 0; i < n; i++) {
    const prev = dedup[(i - 1 + n) % n];
    const curr = dedup[i];
    const next = dedup[(i + 1) % n];
    const ux = curr[0] - prev[0], uy = curr[1] - prev[1];
    const vx = next[0] - curr[0], vy = next[1] - curr[1];
    const cross = Math.abs(ux * vy - uy * vx);
    const areaNorm = cross / Math.max(1e-6, Math.hypot(ux, uy) * Math.hypot(vx, vy));
    if (areaNorm > 0.02) out.push(curr);
  }
  return out.length >= 3 ? out : dedup;
}

/**
 * Snaps nearly horizontal or vertical walls (within ~11° of an axis and <= maxShift grid cells)
 * so LIDAR drift aligns into crisp architectural walls while keeping real diagonals untouched.
 */
function snapOrthogonal(pts: Vec[], maxSlope = 0.2, maxShift = 3.5): Vec[] {
  const out: Vec[] = pts.map(([x, y]) => [x, y]);
  const n = out.length;
  if (n < 3) return out;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) {
      const a = out[i];
      const b = out[(i + 1) % n];
      const dx = Math.abs(b[0] - a[0]);
      const dy = Math.abs(b[1] - a[1]);
      if (Math.hypot(dx, dy) < 2.5) continue;
      if (dy > 0 && dy <= dx * maxSlope && dy <= maxShift) {
        const y = (a[1] + b[1]) / 2;
        a[1] = y;
        b[1] = y;
      } else if (dx > 0 && dx <= dy * maxSlope && dx <= maxShift) {
        const x = (a[0] + b[0]) / 2;
        a[0] = x;
        b[0] = x;
      }
    }
  }
  return cleanPolygon(out, 0.6);
}

/** Formats a polygon loop as an SVG path, optionally rounding corners with quadratic Beziers. */
function polygonToSvgPath(pts: Vec[], cornerRadius: number): string {
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10));
  const n = pts.length;
  if (cornerRadius <= 0 || n < 3) {
    return `M${fmt(pts[0][0])} ${fmt(pts[0][1])}${pts.slice(1).map(([x, y]) => `L${fmt(x)} ${fmt(y)}`).join("")}Z`;
  }
  let d = "";
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const d1x = curr[0] - prev[0], d1y = curr[1] - prev[1];
    const d2x = next[0] - curr[0], d2y = next[1] - curr[1];
    const len1 = Math.hypot(d1x, d1y);
    const len2 = Math.hypot(d2x, d2y);
    const r = Math.min(cornerRadius, len1 * 0.35, len2 * 0.35);
    if (r < 0.25) {
      d += i === 0 ? `M${fmt(curr[0])} ${fmt(curr[1])}` : `L${fmt(curr[0])} ${fmt(curr[1])}`;
    } else {
      const sx = curr[0] - (d1x / len1) * r;
      const sy = curr[1] - (d1y / len1) * r;
      const ex = curr[0] + (d2x / len2) * r;
      const ey = curr[1] + (d2y / len2) * r;
      d += i === 0 ? `M${fmt(sx)} ${fmt(sy)}` : `L${fmt(sx)} ${fmt(sy)}`;
      d += `Q${fmt(curr[0])} ${fmt(curr[1])} ${fmt(ex)} ${fmt(ey)}`;
    }
  }
  return `${d}Z`;
}

export interface SimplifyOptions {
  denoise?: boolean;
  epsilon?: number;
  /** Minimum area (in grid cells) for outer solid islands. */
  minArea?: number;
  /** Minimum area (in grid cells) for interior holes (drops chair/table legs while keeping pillars). */
  minHoleArea?: number;
  /** Snap nearly horizontal/vertical edges to crisp architectural axes. */
  snapOrtho?: boolean;
  /** Corner rounding radius in grid cells (0 for sharp corners). */
  cornerRadius?: number;
}

/**
 * Converts a layer's pixel runs into simplified architectural SVG polygons (in grid cells,
 * rendered with fill-rule="evenodd"). Denoises LIDAR specks/pinholes, traces exact boundary
 * contours (outer rings + interior holes), filters small furniture-leg holes, simplifies
 * staircases with Douglas-Peucker, snaps near-orthogonal walls, and rounds corners.
 */
export function simplifyRunsPath(runs: Run[], opts: SimplifyOptions = {}): string {
  if (!runs.length) return "";
  const denoise = opts.denoise ?? true;
  const epsilon = opts.epsilon ?? 2.2;
  const minArea = opts.minArea ?? 12;
  const minHoleArea = opts.minHoleArea ?? 55;
  const snapOrtho = opts.snapOrtho ?? true;
  const cornerRadius = opts.cornerRadius ?? 0.9;

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y, n] of runs) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x + n > maxX) maxX = x + n;
    if (y + 1 > maxY) maxY = y + 1;
  }
  const gw = maxX - minX + 2;
  const gh = maxY - minY + 2;
  if (gw * gh > 4_000_000) return runsPath(runs);

  const grid = new Uint8Array(gw * gh);
  const idx = (gx: number, gy: number) => gy * gw + gx;
  for (const [x, y, n] of runs) {
    const gy = y - minY + 1;
    const base = gy * gw + (x - minX + 1);
    grid.fill(1, base, base + n);
  }

  // Morphological cleanup: 2 passes closing 1-cell pinholes/slits (n4>=3 preserves 1-cell walls),
  // followed by 2 passes pruning 1-cell protruding spikes/specks (n4<=1 preserves 90° corners).
  if (denoise) {
    const tmp = new Uint8Array(gw * gh);
    for (let pass = 0; pass < 2; pass++) {
      tmp.set(grid);
      for (let gy = 1; gy < gh - 1; gy++) {
        for (let gx = 1; gx < gw - 1; gx++) {
          const i = idx(gx, gy);
          if (grid[i]) continue;
          const n4 = grid[i - 1] + grid[i + 1] + grid[i - gw] + grid[i + gw];
          if (n4 >= 3) tmp[i] = 1;
        }
      }
      grid.set(tmp);
    }
    for (let pass = 0; pass < 2; pass++) {
      tmp.set(grid);
      for (let gy = 1; gy < gh - 1; gy++) {
        for (let gx = 1; gx < gw - 1; gx++) {
          const i = idx(gx, gy);
          if (!grid[i]) continue;
          const n4 = grid[i - 1] + grid[i + 1] + grid[i - gw] + grid[i + gw];
          if (n4 <= 1) tmp[i] = 0;
        }
      }
      grid.set(tmp);
    }
  } else {
    // For thin walls: only remove 0-of-8 isolated single-cell dust specks
    for (let gy = 1; gy < gh - 1; gy++) {
      for (let gx = 1; gx < gw - 1; gx++) {
        const i = idx(gx, gy);
        if (!grid[i]) continue;
        const n8 =
          grid[i - 1] + grid[i + 1] + grid[i - gw] + grid[i + gw] +
          grid[i - gw - 1] + grid[i - gw + 1] + grid[i + gw - 1] + grid[i + gw + 1];
        if (n8 === 0) grid[i] = 0;
      }
    }
  }

  // Directed boundary edges (clockwise around filled cells, counter-clockwise around holes)
  const edges = new Map<number, Vec[]>();
  const addEdge = (x0: number, y0: number, x1: number, y1: number) => {
    const k = vkey(x0, y0);
    let list = edges.get(k);
    if (!list) edges.set(k, (list = []));
    list.push([x1, y1]);
  };
  for (let gy = 1; gy < gh - 1; gy++) {
    const wy = gy - 1 + minY;
    for (let gx = 1; gx < gw - 1; gx++) {
      const i = idx(gx, gy);
      if (!grid[i]) continue;
      const wx = gx - 1 + minX;
      if (!grid[i - gw]) addEdge(wx, wy, wx + 1, wy);
      if (!grid[i + 1]) addEdge(wx + 1, wy, wx + 1, wy + 1);
      if (!grid[i + gw]) addEdge(wx + 1, wy + 1, wx, wy + 1);
      if (!grid[i - 1]) addEdge(wx, wy + 1, wx, wy);
    }
  }

  // Trace closed contour loops; at checkerboard saddle corners prefer a right turn
  const loops: Vec[][] = [];
  for (const [startKey, list] of edges) {
    while (list.length) {
      const sy = (startKey % 65536) - 32768;
      const sx = Math.floor(startKey / 65536) - 32768;
      const next = list.pop()!;
      const poly: Vec[] = [[sx, sy]];
      let prevX = sx, prevY = sy;
      let cx = next[0], cy = next[1];
      let guard = 0;
      while ((cx !== sx || cy !== sy) && guard++ < 500_000) {
        poly.push([cx, cy]);
        const out = edges.get(vkey(cx, cy));
        if (!out || !out.length) break;
        let pick = 0;
        if (out.length > 1) {
          const dx = cx - prevX;
          const dy = cy - prevY;
          // Prefer right turn (cross > 0 in Y-down grid) so loops stay non-self-intersecting
          const rightIdx = out.findIndex(([nx, ny]) => dx * (ny - cy) - dy * (nx - cx) > 0);
          pick = rightIdx >= 0 ? rightIdx : 0;
        }
        const [nx, ny] = out.splice(pick, 1)[0];
        prevX = cx;
        prevY = cy;
        cx = nx;
        cy = ny;
      }
      if (poly.length >= 3) loops.push(poly);
    }
  }

  if (!loops.length) return runsPath(runs);

  const simplified = loops
    .map((loop) => {
      const rawSigned = signedPolygonArea(loop);
      const isHole = rawSigned < 0;
      const rawArea = Math.abs(rawSigned);
      let s = simplifyLoop(loop, epsilon);
      if (snapOrtho && s.length >= 3) {
        s = snapOrthogonal(s);
        if (epsilon > 0) s = simplifyLoop(s, epsilon * 0.55);
      }
      return { pts: s, isHole, area: Math.max(rawArea, Math.abs(signedPolygonArea(s))) };
    })
    .filter((l) => l.pts.length >= 3);

  const kept = simplified.filter((l) => (l.isHole ? l.area >= minHoleArea : l.area >= minArea));
  const outers = simplified.filter((l) => !l.isHole);
  const finalLoops = kept.some((l) => !l.isHole)
    ? kept
    : (outers.length ? outers : simplified).sort((a, b) => b.area - a.area).slice(0, 1);

  return finalLoops.map(({ pts }) => polygonToSvgPath(pts, cornerRadius)).join("");
}

/** Valetudo JSON -> vector map model: layer paths, rooms with label points, robot, charger, restrictions, bounds. */
export function buildVectorMap(json: any): VectorMap {
  if (!json || !Array.isArray(json.layers)) throw new Error("Invalid map data");
  const ps = Number(json.pixelSize) || 5;
  const box: Box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  const grow = (x: number, y: number) => {
    box.minX = Math.min(box.minX, x);
    box.minY = Math.min(box.minY, y);
    box.maxX = Math.max(box.maxX, x);
    box.maxY = Math.max(box.maxY, y);
  };
  let floor = "";
  let walls = "";
  const floorRuns: Run[] = [];
  const wallRuns: Run[] = [];
  const allInteriorRuns: Run[] = [];
  const segments: Segment[] = [];
  for (const layer of json.layers as ValetudoLayer[]) {
    const runs = layerRuns(layer);
    if (!runs.length) continue;
    for (const [x, y, n] of runs) {
      grow(x * ps, y * ps);
      grow((x + n) * ps, (y + 1) * ps);
    }
    if (layer.type === "floor") {
      floor += runsPath(runs);
      floorRuns.push(...runs);
      allInteriorRuns.push(...runs);
    } else if (layer.type === "wall") {
      walls += runsPath(runs);
      wallRuns.push(...runs);
    } else if (layer.type === "segment") {
      const id = Number(layer.metaData?.segmentId);
      if (!Number.isFinite(id)) continue;
      allInteriorRuns.push(...runs);
      const rows = new Map<number, Array<[number, number]>>();
      let sx = 0, sy = 0, count = 0;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const [x, y, n] of runs) {
        let row = rows.get(y);
        if (!row) rows.set(y, (row = []));
        row.push([x, n]);
        sx += (x + n / 2) * n;
        sy += (y + 0.5) * n;
        count += n;
        x0 = Math.min(x0, x); y0 = Math.min(y0, y);
        x1 = Math.max(x1, x + n); y1 = Math.max(y1, y + 1);
      }
      let mid: Vec = [(sx / count) * ps, (sy / count) * ps];
      // A concave room can have its centroid outside: fall back to the middle of the widest run of the middle row
      if (!segmentContains(rows, mid[0] / ps, mid[1] / ps)) {
        const midRow = Math.round((y0 + y1) / 2);
        const row = closestRow(rows, midRow);
        if (row) {
          const [x, n] = row.runs.reduce((a, b) => (b[1] > a[1] ? b : a));
          mid = [(x + n / 2) * ps, (row.y + 0.5) * ps];
        }
      }
      segments.push({
        id,
        name: layer.metaData?.name ?? undefined,
        d: runsPath(runs),
        smoothD: simplifyRunsPath(runs, { denoise: true, epsilon: 2.2, minArea: 12, minHoleArea: 55, snapOrtho: true, cornerRadius: 0.9 }),
        rows,
        mid,
        size: [(x1 - x0) * ps, (y1 - y0) * ps],
      });
    }
  }
  const pose = (e?: ValetudoEntity): Pose | undefined =>
    e && e.points?.length >= 2 ? { x: e.points[0], y: e.points[1], angle: Number(e.metaData?.angle) || 0 } : undefined;
  const entities: ValetudoEntity[] = Array.isArray(json.entities) ? json.entities : [];
  const robot = pose(entities.find((e) => e.type === "robot_position"));
  const charger = pose(entities.find((e) => e.type === "charger_location"));
  if (robot) grow(robot.x, robot.y);
  if (charger) grow(charger.x, charger.y);
  const ofType = (t: string, minLen = 0) =>
    entities
      .filter((e) => e.type === t && Array.isArray(e.points) && e.points.length >= minLen)
      .map((e) => e.points);
  const paths = ofType("path").map(cleanPolyline).filter((p) => p.length >= 4);
  if (!Number.isFinite(box.minX)) Object.assign(box, { minX: 0, minY: 0, maxX: 100, maxY: 100 });
  segments.sort((a, b) => a.id - b.id);
  const smoothOutline = allInteriorRuns.length
    ? simplifyRunsPath(allInteriorRuns, { denoise: true, epsilon: 2.2, minArea: 16, minHoleArea: 55, snapOrtho: true, cornerRadius: 1.2 })
    : "";
  return {
    kind: "vector",
    pixelSize: ps,
    // The document's rotation is counter-clockwise on screen (its Y axis points down, the robot's up)
    rotation: normRotation(360 - (Number(json.metaData?.rotation) || 0)),
    floor,
    walls,
    smoothFloor: smoothOutline || simplifyRunsPath(floorRuns, { denoise: true, epsilon: 2.2, minArea: 16, minHoleArea: 55, snapOrtho: true, cornerRadius: 1.2 }),
    smoothWalls: smoothOutline || simplifyRunsPath(wallRuns, { denoise: false, epsilon: 1.4, minArea: 10, minHoleArea: 55, snapOrtho: true, cornerRadius: 0 }),
    segments,
    robot,
    charger,
    paths,
    noGo: ofType("no_go_area", 6),
    noMop: ofType("no_mop_area", 6),
    virtualWalls: ofType("virtual_wall", 4),
    activeZones: ofType("active_zone", 6),
    bounds: box,
  };
}

/** Keeps finite coordinate pairs and drops consecutive duplicates (dreame-vacuum repeats interior joints). */
function cleanPolyline(pts: number[]): number[] {
  const out: number[] = [];
  for (let i = 0; i + 1 < pts.length; i += 2) {
    const x = pts[i];
    const y = pts[i + 1];
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (out.length >= 2 && out[out.length - 2] === x && out[out.length - 1] === y) continue;
    out.push(x, y);
  }
  return out;
}

/**
 * SVG path `d` for cleaning polylines.
 * Skips empty or single-point entries: dreame-vacuum emits `{ type: "path", points: [] }`
 * whenever two non-LINE trace commands occur in a row, and an emitted `"ML"` causes the
 * browser's SVG parser to abort and discard every subsequent path segment.
 */
export function pathSvgD(paths: number[][]): string {
  let d = "";
  for (const p of paths) {
    const end = p.length & ~1;
    if (end < 4) continue;
    d += `M${p[0]} ${p[1]}L`;
    for (let i = 2; i < end; i += 2) d += (i > 2 ? " " : "") + `${p[i]} ${p[i + 1]}`;
  }
  return d;
}

/** The row of runs nearest to grid row `y`. */
function closestRow(rows: Map<number, Array<[number, number]>>, y: number) {
  let best: { y: number; runs: Array<[number, number]> } | undefined;
  for (const [ry, runs] of rows) if (!best || Math.abs(ry - y) < Math.abs(best.y - y)) best = { y: ry, runs };
  return best;
}

/** True when grid point (gx, gy) falls inside the room's runs. */
function segmentContains(rows: Map<number, Array<[number, number]>>, gx: number, gy: number): boolean {
  const row = rows.get(Math.floor(gy));
  return !!row?.some(([x, n]) => gx >= x && gx < x + n);
}

/** The room under a content point, if any. */
export function roomAt(model: MapModel, cx: number, cy: number): number | undefined {
  if (model.kind === "vector") {
    const gx = cx / model.pixelSize;
    const gy = cy / model.pixelSize;
    return model.segments.find((s) => segmentContains(s.rows, gx, gy))?.id;
  }
  const [x, y] = contentToMm(model, cx, cy);
  const hits = model.rooms.filter((r) => x >= r.box[0] && x <= r.box[2] && y >= r.box[1] && y <= r.box[3]);
  hits.sort((a, b) => (a.box[2] - a.box[0]) * (a.box[3] - a.box[1]) - (b.box[2] - b.box[0]) * (b.box[3] - b.box[1]));
  return hits[0]?.id;
}

/** Any angle -> 0, 90, 180 or 270. */
export function normRotation(deg: unknown): number {
  const r = Math.round((Number(deg) || 0) / 90) * 90;
  return ((r % 360) + 360) % 360;
}

// ------------------------------------------------------------ image model

/** Attributes of camera.*_map plus the image size -> image map model, or undefined without calibration points. */
export function buildImageMap(attrs: Record<string, any>, url: string, width: number, height: number): ImageMap | undefined {
  const affine = affineFromCalibration(attrs.calibration_points);
  if (!affine) return undefined;
  const model: ImageMap = {
    kind: "image",
    url,
    width,
    height,
    rotation: 0,
    affine,
    rooms: [],
    bounds: { minX: 0, minY: 0, maxX: width, maxY: height },
  };
  const rooms = attrs.rooms && typeof attrs.rooms === "object" ? Object.values(attrs.rooms as Record<string, any>) : [];
  for (const r of rooms) {
    const id = Number(r.room_id ?? r.id);
    if (!Number.isFinite(id) || ![r.x0, r.y0, r.x1, r.y1].every(Number.isFinite)) continue;
    const box: Zone = [Math.min(r.x0, r.x1), Math.min(r.y0, r.y1), Math.max(r.x0, r.x1), Math.max(r.y0, r.y1)];
    const cx = Number.isFinite(r.x) ? r.x : (box[0] + box[2]) / 2;
    const cy = Number.isFinite(r.y) ? r.y : (box[1] + box[3]) / 2;
    model.rooms.push({ id, box, mid: mmToContent(model, cx, cy) });
  }
  const pos = attrs.vacuum_position;
  if (pos && Number.isFinite(pos.x)) {
    const [x, y] = mmToContent(model, pos.x, pos.y);
    model.robot = { x, y, angle: 0 };
  }
  return model;
}

// ------------------------------------------------------------ map extras (camera.*_map attributes)

/** A piece of furniture the robot recognised: centre and size in mm, rotation in degrees. */
export interface Furniture {
  x: number;
  y: number;
  w: number;
  h: number;
  angle: number;
  type?: string;
}

/** An obstacle the robot met, in mm, with its photo when the integration has one. */
export interface Obstacle {
  id: string;
  x: number;
  y: number;
  type?: string;
  room?: string;
  possibility?: number;
  ignored: boolean;
  picture?: string;
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : Number(v));

/** Corners (mm, in order) of a w x h rectangle centred at (x, y), turned by `angle` degrees. */
export function rectCorners(x: number, y: number, w: number, h: number, angle: number): Point[] {
  const a = (angle * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([dx, dy]) => [x + dx * cos - dy * sin, y + dx * sin + dy * cos]);
}

/** Furniture from the map camera's `furnitures` attribute; malformed entries are skipped. */
export function readFurniture(attrs: Record<string, any> | undefined): Furniture[] {
  const list = Array.isArray(attrs?.furnitures) ? attrs!.furnitures : [];
  return list
    .map((f: any) => ({ x: num(f.x), y: num(f.y), w: num(f.width), h: num(f.height), angle: num(f.angle) || 0, type: f.type ? String(f.type) : undefined }))
    .filter((f: Furniture) => [f.x, f.y, f.w, f.h].every(Number.isFinite) && f.w > 0 && f.h > 0);
}

/** Rounding allowed when a detected carpet is compared with an ignored one: a map pixel, in mm. */
const CARPET_SLOP = 50;

/** A list of areas from the map camera, as polygons [x0, y0, ..., x3, y3] in mm. */
function readAreas(value: unknown): number[][] {
  const list = Array.isArray(value) ? value : [];
  return list
    .map((c: any) => [c.x0, c.y0, c.x1, c.y1, c.x2, c.y2, c.x3, c.y3].map(num))
    .filter((p: number[]) => p.every(Number.isFinite));
}

/** Bounding rectangle of a polygon [x0, y0, x1, y1, ...]. */
function boundsOf(p: number[]): Zone {
  const xs = p.filter((_, i) => i % 2 === 0);
  const ys = p.filter((_, i) => i % 2 === 1);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

/**
 * Carpets from the map camera, as polygons [x0, y0, ..., x3, y3] in mm: the ones added by hand
 * (`carpets`) and the ones the robot found (`detected_carpets`), without those the user told it
 * to ignore (`deleted_carpets`).
 */
export function readCarpets(attrs: Record<string, any> | undefined): number[][] {
  const ignored = readAreas(attrs?.deleted_carpets).map(boundsOf);
  const detected = readAreas(attrs?.detected_carpets).filter((p) => {
    const [x0, y0, x1, y1] = boundsOf(p);
    return !ignored.some((z) => x0 >= z[0] - CARPET_SLOP && y0 >= z[1] - CARPET_SLOP && x1 <= z[2] + CARPET_SLOP && y1 <= z[3] + CARPET_SLOP);
  });
  return [...readAreas(attrs?.carpets), ...detected];
}

/** A threshold, ramp or curtain from camera.*_map, as a 2-point line or 4-corner polygon in mm. */
export interface MapFeature {
  kind: "line" | "area";
  points: number[];
}

export interface MapFeatures {
  passableThresholds: MapFeature[];
  impassableThresholds: MapFeature[];
  ramps: MapFeature[];
  curtains: MapFeature[];
}

export const EMPTY_FEATURES: MapFeatures = {
  passableThresholds: [],
  impassableThresholds: [],
  ramps: [],
  curtains: [],
};

/** Parses map features (thresholds, ramps, curtains) encoded as 4-corner areas or 2-point lines in mm. */
function readFeatureList(value: unknown): MapFeature[] {
  const list = Array.isArray(value) ? value : [];
  const out: MapFeature[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    if (Array.isArray(item)) {
      const nums = item.map(num);
      if (nums.length >= 8 && nums.slice(0, 8).every(Number.isFinite)) out.push({ kind: "area", points: nums.slice(0, 8) });
      else if (nums.length >= 4 && nums.slice(0, 4).every(Number.isFinite)) out.push({ kind: "line", points: nums.slice(0, 4) });
      continue;
    }
    const f = item as Record<string, unknown>;
    const area = [f.x0, f.y0, f.x1, f.y1, f.x2, f.y2, f.x3, f.y3].map(num);
    if (area.every(Number.isFinite)) {
      out.push({ kind: "area", points: area });
      continue;
    }
    const line = [f.x0, f.y0, f.x1, f.y1].map(num);
    if (line.every(Number.isFinite)) out.push({ kind: "line", points: line });
  }
  return out;
}

/** Thresholds, ramps and curtains from the map camera's attributes. */
export function readMapFeatures(attrs: Record<string, any> | undefined): MapFeatures {
  if (!attrs) return EMPTY_FEATURES;
  return {
    passableThresholds: readFeatureList(attrs.passable_thresholds),
    impassableThresholds: readFeatureList(attrs.impassable_thresholds),
    ramps: readFeatureList(attrs.ramps),
    curtains: readFeatureList(attrs.curtains),
  };
}

/** Obstacles from the map camera's `obstacles`, each with its photo from `obstacle_picture` ("<id>: ..." -> URL). */
export function readObstacles(attrs: Record<string, any> | undefined): Obstacle[] {
  const items = attrs?.obstacles && typeof attrs.obstacles === "object" ? Object.entries(attrs.obstacles as Record<string, any>) : [];
  const pictures = Object.entries((attrs?.obstacle_picture ?? {}) as Record<string, string>);
  return items
    .map(([id, o]) => ({
      id,
      x: num(o.x),
      y: num(o.y),
      type: o.type ? String(o.type) : undefined,
      room: o.room ? String(o.room) : undefined,
      possibility: Number.isFinite(num(o.possibility)) ? num(o.possibility) : undefined,
      ignored: /ignored/i.test(String(o.ignore_status ?? "")) && !/not ignored/i.test(String(o.ignore_status ?? "")),
      picture: pictures.find(([label]) => label.split(":")[0].trim() === id)?.[1],
    }))
    .filter((o) => Number.isFinite(o.x) && Number.isFinite(o.y));
}
