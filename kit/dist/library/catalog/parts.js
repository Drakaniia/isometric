import { ball, cbox, cyl, defineDrawing, prism } from '../../build.js';
export { grid, slots, textLines, tickRing, gearProfile } from '../../build.js';
export const turn = (axis, deg, ...pivot) => ({ r: { axis, deg, pivot } });
export const spin = (axis, ...pivot) => ({ r: { axis, deg: 360, pivot }, mode: 'loop' });
export function author(category, kind = 'scene', pose = 'standing') {
    return (name, label, parts, action, keywords = '', id) => {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const explicit = parts.some((p) => p.group);
        const tracks = Array.isArray(action)
            ? typeof action[0] === 'number'
                ? [{ group: 'action', t: action }]
                : action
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
export const block = (x, y, z, w, h, d, role = 'body', r = 0) => cbox(x, y, z, [w, h, d], { role, r, seg: r >= 0.3 ? 8 : 4 });
export const panel = (x, y, z, w, h, d, front = [], role = 'body', r = 0.12) => cbox(x, y, z, [w, h, d], { role, r, axis: 'z', seg: r >= 0.3 ? 8 : 4, decals: { front } });
export const tray = (x, y, z, w, d, top = [], role = 'face', h = 0.18) => cbox(x, y, z, [w, h, d], { role, r: 0.15, seg: 4, decals: { top } });
export const drum = (x, y, z, r, h, role = 'body', r2 = r) => cyl([x, y, z], r, h, { role, r2, n: Math.max(r, r2) >= 0.7 ? 48 : 24 });
export const disc = (x, y, z, r, d, role = 'body', front = []) => cyl([x, y, z], r, d, { axis: 'z', role, n: r >= 0.7 ? 48 : 28, decals: { front } });
export const orb = (x, y, z, r, role = 'body') => ball([x, y, z], r, { role });
export const cut = (x, y, z, profile, depth, role = 'body', axis = 'z') => prism([x, y, z], profile, depth, { axis, role });
export const tilt = (p, axis, deg, ...pivot) => ({
    ...p,
    rot: [...(p.rot || []), { axis, deg, pivot }],
});
export const moving = (p) => ({ ...p, group: 'action' });
export const repeat = (n, make) => Array.from({ length: n }, (_, i) => make(i)).flat();
export const arc = (x, y, r, start, end, n = Math.max(8, Math.ceil(Math.abs(end - start) / 7.5))) => Array.from({ length: n + 1 }, (_, i) => {
    const a = ((start + ((end - start) * i) / n) * Math.PI) / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
});
export const arch = (x, y, z, r, thickness, depth, role = 'body', start = 0, end = 180) => cut(x, y, z, [...arc(0, 0, r, start, end), ...arc(0, 0, r - thickness, end, start)], depth, role);
// Straight links are centred between their two ends.
export function link(x, y, z, x2, y2, width, role = 'body') {
    const a = (x + x2) / 2, b = (y + y2) / 2;
    return tilt(block(a, b - width / 2, z, Math.hypot(x2 - x, y2 - y), width, width, role), 'z', (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI, a, b, z);
}
export const dot = (cx, cy, r, fill = 'ink') => ({
    t: 'circle',
    cx,
    cy,
    r,
    fill,
    stroke: true,
});
export const rect = (x, y, w, h, fill = 'face', r = 0.05) => ({
    t: 'rect',
    x,
    y,
    w,
    h,
    r,
    fill,
    stroke: true,
});
export const line = (pts, width = 1, stroke = 'ink') => ({ t: 'line', pts, width, stroke });
export const poly = (pts, fill = 'accent') => ({ t: 'line', pts, fill, closed: true });
export const plus = (x, y, r, fill = 'accent') => poly([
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
].map(([a, b]) => [x + (a * r) / 3, y + (b * r) / 3]), fill);
export function anatomy(base, extra = []) {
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
