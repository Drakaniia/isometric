import { ball, cbox, cyl, defineDrawing, prism } from '../../build.js';
import type { Axis, Vec3 } from '../../math.js';
import type { CategoryId, Decal, Drawing, Paint, Part, Role, Track } from '../../model.js';
export { grid, slots, textLines, tickRing, gearProfile } from '../../build.js';
export type { Part, Role, Decal, Drawing, Vec3 };

export type Point = [number, number];
type Action = Vec3 | Omit<Track, 'group'>;
export const turn = (axis: Axis, deg: number, ...pivot: Vec3): Action => ({ r: { axis, deg, pivot } });
export const spin = (axis: Axis, ...pivot: Vec3): Action => ({ r: { axis, deg: 360, pivot }, mode: 'loop' });

export function author(category: CategoryId, kind: Drawing['kind'] = 'scene', pose: Drawing['pose'] = 'standing') {
  return (
    name: string,
    label: string,
    parts: Part[],
    action: Action | Track[],
    keywords = '',
    id?: string
  ): Drawing => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const explicit = parts.some((p) => p.group);
    const tracks: Track[] = Array.isArray(action)
      ? typeof action[0] === 'number'
        ? [{ group: 'action', t: action as Vec3 }]
        : (action as Track[])
      : [{ group: 'action', ...action }];
    return defineDrawing({
      id: id ?? (kind === 'icon' ? slug : 'scene-' + slug),
      name,
      category,
      kind,
      pose,
      createdAt: '2026-12-22',
      tags: [category, ...keywords.split(' ').filter(Boolean)],
      description: `${name}. ${label[0].toUpperCase()}${label.slice(1)}.`,
      prompt: `/isometric draw ${name} as an isometric ${kind} with clean outlines. Animate the preview so ${label}.`,
      parts: explicit ? parts : parts.map((p) => (p.role === 'accent' ? moving(p) : p)),
      motion: { label, duration: tracks[0].mode === 'loop' ? 3 : kind === 'icon' ? 1.6 : 2, tracks },
    });
  };
}

// Coordinates use the centre of the footprint and the height of its bottom face.
export const block = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  role: Role = 'body',
  r = 0
) => cbox(x, y, z, [w, h, d], { role, r, seg: r >= 0.3 ? 8 : 4 });
export const panel = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  front: Decal[] = [],
  role: Role = 'body',
  r = 0.12
) => cbox(x, y, z, [w, h, d], { role, r, axis: 'z', seg: r >= 0.3 ? 8 : 4, decals: { front } });
export const tray = (
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  top: Decal[] = [],
  role: Role = 'face',
  h = 0.18
) => cbox(x, y, z, [w, h, d], { role, r: 0.15, seg: 4, decals: { top } });
export const drum = (x: number, y: number, z: number, r: number, h: number, role: Role = 'body', r2 = r) =>
  cyl([x, y, z], r, h, { role, r2, n: Math.max(r, r2) >= 0.7 ? 48 : 24 });
export const disc = (
  x: number,
  y: number,
  z: number,
  r: number,
  d: number,
  role: Role = 'body',
  front: Decal[] = []
) => cyl([x, y, z], r, d, { axis: 'z', role, n: r >= 0.7 ? 48 : 28, decals: { front } });
export const orb = (x: number, y: number, z: number, r: number, role: Role = 'body') =>
  ball([x, y, z], r, { role });
export const cut = (
  x: number,
  y: number,
  z: number,
  profile: Point[],
  depth: number,
  role: Role = 'body',
  axis: Axis = 'z'
) => prism([x, y, z], profile, depth, { axis, role });
export const tilt = (p: Part, axis: Axis, deg: number, ...pivot: Vec3): Part => ({
  ...p,
  rot: [...(p.rot || []), { axis, deg, pivot }],
});
export const moving = (p: Part): Part => ({ ...p, group: 'action' });
export const repeat = (n: number, make: (i: number) => Part | Part[]) =>
  Array.from({ length: n }, (_, i) => make(i)).flat();
export const arc = (x: number, y: number, r: number, start: number, end: number, n = Math.max(8, Math.ceil(Math.abs(end - start) / 7.5))): Point[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((start + ((end - start) * i) / n) * Math.PI) / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
export const arch = (
  x: number,
  y: number,
  z: number,
  r: number,
  thickness: number,
  depth: number,
  role: Role = 'body',
  start = 0,
  end = 180
) => cut(x, y, z, [...arc(0, 0, r, start, end), ...arc(0, 0, r - thickness, end, start)], depth, role);
// Straight links are centred between their two ends.
export function link(x: number, y: number, z: number, x2: number, y2: number, width: number, role: Role = 'body') {
  const a = (x + x2) / 2,
    b = (y + y2) / 2;
  return tilt(
    block(a, b - width / 2, z, Math.hypot(x2 - x, y2 - y), width, width, role),
    'z',
    (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI,
    a,
    b,
    z
  );
}
export const dot = (cx: number, cy: number, r: number, fill: Paint = 'ink'): Decal => ({
  t: 'circle',
  cx,
  cy,
  r,
  fill,
  stroke: true,
});
export const rect = (x: number, y: number, w: number, h: number, fill: Paint = 'face', r = 0.05): Decal => ({
  t: 'rect',
  x,
  y,
  w,
  h,
  r,
  fill,
  stroke: true,
});
export const line = (pts: Point[], width = 1, stroke: Paint = 'ink'): Decal => ({ t: 'line', pts, width, stroke });
export const poly = (pts: Point[], fill: Paint = 'accent'): Decal => ({ t: 'line', pts, fill, closed: true });
export const plus = (x: number, y: number, r: number, fill: Paint = 'accent') =>
  poly(
    [
      [-1, -3],
      [1, -3],
      [1, -1],
      [3, -1],
      [3, 1],
      [1, 1],
      [1, 3],
      [-1, 3],
      [-1, 1],
      [-3, 1],
      [-3, -1],
      [-1, -1],
    ].map(([a, b]) => [x + (a * r) / 3, y + (b * r) / 3]),
    fill
  );

export function anatomy(base: Drawing, extra: Part[] = []): Drawing {
  const name = base.name + ', Anatomy';
  return defineDrawing({
    ...base,
    name,
    id: base.id.replace(/^scene-/, '') + '-anatomy',
    tags: [...base.tags, 'anatomy', 'assembly'],
    description: name + '. ' + base.description,
    prompt: base.prompt + ' Show the assembly on a measured plinth.',
    plinth: { always: true, margin: 1 },
    parts: [...base.parts, ...extra],
  });
}
