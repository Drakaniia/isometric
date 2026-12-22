import { cbox, cyl, defineDrawing, grid, slots } from '../build.js';
function shape(id, name, description, tags, parts, motion, kind = 'icon') {
    return defineDrawing({
        id, name, category: 'shapes', kind, tags, description, parts, motion,
        createdAt: '2026-12-22', prompt: `/isometric draw ${name.toLowerCase()}. ${description}`,
    });
}
const cube = shape('cube', 'Cube', 'A single rounded cube with a small square inset on top.', ['box', 'solid'], [
    cbox(0, 0, 0, [2.6, 2.6, 2.6], { r: 0.17, group: 'cube', decals: {
            top: [{ t: 'rect', x: 0.92, y: 0.92, w: 0.76, h: 0.76, r: 0.12, fill: 'accent', stroke: true }],
        } }),
], { duration: 1.8, label: 'the cube turns', tracks: [{ group: 'cube', r: { axis: 'y', deg: 35, pivot: [0, 0, 0] } }] });
const stack = shape('stack', 'Stack', 'Three thin square slabs with a coloured core.', ['sheets', 'layers', 'pile'], [0, 1, 2].map(i => cbox(0, i * 0.89, 0, [3, 0.44, 3], {
    r: 0.19, role: i === 1 ? 'accent' : 'body', group: 'slab' + i,
})), { duration: 1.6, label: 'the stack opens from the top', tracks: [
        { group: 'slab2', t: [0, 0.95, 0], to: 0.88 }, { group: 'slab1', t: [0, 0.5, 0], from: 0.16 },
    ] });
const plane = shape('plane', 'Plane', 'Four quadrants form a low square plane.', ['tile', 'surface', 'floor'], [0, 1, 2, 3].map(i => cbox(i % 2 ? 0.8 : -0.8, 0, i < 2 ? -0.8 : 0.8, [1.56, 0.38, 1.56], {
    r: 0.09, role: i === 1 ? 'accent' : 'body', group: 'tile' + i,
})), { duration: 1.5, label: 'one quarter lifts clear', tracks: [{ group: 'tile1', t: [0, 0.72, 0], ease: 'back' }] });
const steps = shape('steps', 'Steps', 'Three square columns rise in equal steps.', ['stairs', 'growth', 'bars'], [0, 1, 2].map(i => cbox((i - 1) * 1.46, 0, (1 - i) * 0.85, [1.4, 0.83 * (i + 1), 1.4], {
    r: 0.14, group: 'step' + i, role: i === 2 ? 'accent' : 'body',
})), { duration: 1.8, label: 'the steps grow in sequence', tracks: [0, 1, 2].map((i) => ({
        group: 'step' + i, s: { k: [1, 1 + 0.55 / (i + 1), 1], pivot: [0, 0, 0] }, from: i * 0.18, to: 0.62 + i * 0.18,
    })) });
const disc = shape('disc', 'Disc', 'A cylindrical puck with a recessed ring and a single index mark.', ['disk', 'cylinder', 'dial'], [cyl([0, 0, 0], 1.6, 1.36, { n: 64, group: 'disc', decals: { top: [
                { t: 'circle', cx: 1.6, cy: 1.6, r: 1.11, stroke: 'soft' },
                { t: 'rect', x: 1.47, y: 0.18, w: 0.26, h: 0.6, r: 0.09, fill: 'accent', stroke: true },
            ] } })], { duration: 2, label: 'the index sweeps around the dial', tracks: [
        { group: 'disc', r: { axis: 'y', deg: 145, pivot: [0, 0, 0] } },
    ] });
const cluster = shape('cluster', 'Cluster', 'Three adjoining cubes form an open corner.', ['group', 'corner', 'blocks'], [[0, 0], [1.55, 0], [0, 1.55]].map(([x, z], i) => cbox(x, 0, z, [1.46, 1.46, 1.46], {
    r: 0.15, role: i === 0 ? 'accent' : 'body', group: 'node' + i,
})), { duration: 1.6, label: 'the corner rises as the sides separate', tracks: [
        { group: 'node0', t: [0, 0.62, 0] }, { group: 'node1', t: [0.38, 0, 0] }, { group: 'node2', t: [0, 0, 0.38] },
    ] });
const octants = Array.from({ length: 8 }, (_, i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
const cubes = shape('cubes', 'Cubes', 'Eight separated blocks form a larger cube.', ['voxel', 'array', 'group'], octants.map(([x, y, z], i) => cbox(x * 0.83, y * 0.83, z * 0.83, [1.32, 1.32, 1.32], {
    r: 0.19, group: 'block' + i, role: i === 7 ? 'accent' : 'body',
})), { duration: 1.9, label: 'the eight blocks expand apart', tracks: octants.map(([x, y, z], i) => ({
        group: 'block' + i, t: [x * 0.36, y * 0.36, z * 0.36],
    })) });
function stage(top = []) {
    return cbox(0, 0, 0, [6, 0.26, 6], { r: 0.35, role: 'face', decals: { top } });
}
function layers(anatomy) {
    const parts = [stage()];
    for (let i = 0; i < 4; i++) {
        const y = 0.26 + i * (anatomy ? 0.74 : 0.57);
        parts.push(cbox(!anatomy && i === 3 ? 0.66 : 0, y, 0, [3.75, 0.28, 3.75], {
            r: 0.23, group: 'layer' + i, role: i === 2 ? 'accent' : 'body',
            decals: { top: i === 3 ? [
                    { t: 'rect', x: 0.27, y: 0.27, w: 3.21, h: 3.21, r: 0.14, stroke: 'soft' },
                    slots(0.58, 0.6, 4, 0.18, 0.69),
                ] : [] },
        }));
    }
    if (anatomy)
        for (const x of [-2.13, 2.13])
            for (const z of [-2.13, 2.13]) {
                parts.push(cyl([x, 0.26, z], 0.14, 0.16, { role: 'detail' }), cyl([x, 0.42, z], 0.065, 3.48, { role: 'body' }), cyl([x, 3.9, z], 0.11, 0.1, { role: 'detail' }));
            }
    return parts;
}
function blocks(anatomy) {
    const parts = [stage(grid(0.75, 0.75, 3, 3, 1.44, 1.44, 0.09, { fill: 'body', r: 0.12 }))];
    const cells = anatomy ? [[-1, 1, 0], [-1, 0, 0], [1, -1, 0], [1, -1, 1]] :
        [[-1, 0, 0], [0, -1, 0], [0, 0, 0], [0, 0, 1]];
    for (const [x, z, level] of cells) {
        parts.push(cbox(x * 1.53, 0.26 + level * 1.46, z * 1.53, [1.44, 1.46, 1.44], {
            r: 0.12, role: level ? 'accent' : 'body', group: level ? 'cap' : undefined,
        }));
    }
    return parts;
}
function cards(anatomy) {
    const parts = [stage()];
    for (let i = 0; i < 5; i++) {
        const y = 0.26 + i * (anatomy ? 0.13 : 0.32);
        const top = anatomy ? [
            { t: 'circle', cx: 0.48, cy: 0.57, r: 0.14, fill: 'detail', stroke: true },
            ...grid(1, 0.16, 4, 1, 0.78, 0.82, 0.1, { fill: i === 4 ? 'accent' : 'face' }),
        ] : [{ t: 'rect', x: 0.23, y: 0.23, w: 3.64, h: 2.29, r: 0.12, stroke: 'soft' },
            { t: 'circle', cx: 0.76, cy: 0.78, r: 0.23, fill: 'accent', stroke: true },
            slots(2.7, 2.04, 5, 0.15, 0.25)];
        const pivot = [anatomy ? -1.9 : 0, y, 0];
        parts.push(cbox(anatomy ? 0.17 : 0, y, 0, anatomy ? [5.1, 0.13, 1.14] : [4.1, 0.22, 2.75], {
            r: anatomy ? 0.16 : 0.24, role: !anatomy && i === 1 ? 'accent' : 'body',
            group: 'card' + i, rot: [{ axis: 'y', deg: (i - 2) * (anatomy ? 13 : 7), pivot }], decals: { top },
        }));
    }
    return parts;
}
function board(anatomy) {
    const parts = [stage(), cbox(0, 0.26, 0, [4.94, 0.24, 4.94], { r: 0.19, decals: {
                top: grid(0.15, 0.15, 4, 4, 1.1, 1.1, 0.08, { fill: 'face', r: 0.06 }),
            } })];
    if (anatomy)
        for (let x = 0; x < 4; x++)
            for (let z = 0; z < 4; z++) {
                parts.push(cbox((x - 1.5) * 1.18, 0.5, (z - 1.5) * 1.18, [1.07, 0.16, 1.07], { r: 0.08 }));
            }
    parts.push(cbox(0.59, anatomy ? 0.66 : 0.5, -0.59, [1.03, 1.03, 1.03], { r: 0.1, role: 'accent', group: 'cursor' }));
    return parts;
}
function scenes(anatomy) {
    const scene = (id, name, description, tags, parts, motion) => {
        const d = shape(anatomy ? id + '-anatomy' : id, anatomy ? name + ', Anatomy' : name, description, tags, parts, motion, 'scene');
        if (anatomy)
            d.plinth = { always: true, margin: 0.94 };
        return d;
    };
    return [
        scene('layers', 'Layers', anatomy ? 'Four plates lifted between alignment posts.' : 'A sliding stack of four offset plates.', ['sheets', 'stack', 'plates'], layers(anatomy), {
            duration: 2.2, label: anatomy ? 'the plates lift along the guides' : 'the upper plates slide apart',
            tracks: [1, 2, 3].map((i) => ({ group: 'layer' + i, from: (3 - i) * 0.13,
                t: anatomy ? [0, i * 0.32, 0] : [i === 2 ? -0.68 : 0.32, i * 0.21, 0] })),
        }),
        scene('blocks', 'Blocks', anatomy ? 'A tower and a pair of blocks on a positioning tray.' : 'A pyramid of building blocks on a tiled base.', ['cube', 'building', 'puzzle'], blocks(anatomy), {
            duration: 1.9, label: anatomy ? 'the upper block lifts and turns' : 'the top block rises',
            tracks: [{ group: 'cap', t: [0, 0.81, 0], ease: 'out' },
                { group: 'cap', r: { axis: 'y', deg: anatomy ? 65 : 22, pivot: anatomy ? [1.53, 0, -1.53] : [0, 0, 0] }, from: 0.2 }],
        }),
        scene('cards', 'Cards', anatomy ? 'Five colour strips pivot around a common rivet.' : 'A loose stack of rounded cards.', ['swatch', 'deck', 'fan'], cards(anatomy), {
            duration: 2.1, label: anatomy ? 'the swatch fan folds together' : 'the deck fans out',
            tracks: [0, 1, 3, 4].map((i) => ({ group: 'card' + i,
                r: { axis: 'y', deg: (i - 2) * (anatomy ? -11 : 8), pivot: [anatomy ? -1.9 : 0, 0, 0] },
            })),
        }),
        scene('grid', 'Grid', anatomy ? 'A movable block on sixteen raised keys.' : 'A single cube on a four-by-four board.', ['matrix', 'tiles', 'board'], board(anatomy), {
            duration: 1.8, label: 'the cube hops to the next square', tracks: [
                { group: 'cursor', t: [0, 0.52, 0], to: 0.28, ease: 'out' },
                { group: 'cursor', t: anatomy ? [-1.18, 0, 0] : [0, 0, 1.18], from: 0.16, to: 0.84 },
                { group: 'cursor', t: [0, -0.52, 0], from: 0.72, ease: 'in' },
            ],
        }),
    ];
}
export const shapes = [cube, stack, plane, steps, disc, cluster, cubes, ...scenes(false), ...scenes(true)];
