import {
  author,
  block as box,
  panel,
  tray,
  drum,
  disc,
  cut,
  moving,
  repeat,
  turn,
  link,
  dot,
  rect,
  line,
} from './parts.js';
import type { Role } from './parts.js';

const scene = author('construction');
const tracks = [
  box(0, 0.25, 0, 3.8, 0.65, 1.83, 'detail'),
  ...[-1.14, 1.14].map((z) =>
    panel(
      0,
      0,
      z,
      4.65,
      0.98,
      0.56,
      Array.from({ length: 5 }, (_, i) => dot(i * 0.88 + 0.56, 0.49, 0.3, 'face')),
      'ink',
      0.48
    )
  ),
];
const machine = [
  ...tracks,
  box(0, 0.98, 0, 4, 0.35, 2.46),
  {
    ...panel(-0.78, 1.33, 0, 1.78, 1.9, 2),
    decals: {
      front: [rect(0.14, 0.13, 1.5, 1.64), rect(0.24, 0.24, 1.3, 0.91, 'ink'), rect(0.3, 1.34, 0.38, 0.11, 'detail')],
      right: [rect(0.19, 0.18, 1.62, 1.01, 'ink')],
    },
  },
  box(-0.78, 3.23, 0, 2, 0.14, 2.22),
];
const corners = (x: number, z: number) => [
  [-x, z],
  [x, z],
  [-x, -z],
  [x, -z],
];
export function posts(x: number, z: number, h: number, w = 0.17) {
  return corners(x, z).map(([a, b]) => box(a, 0, b, w, h, w));
}
export const roof = (x: number, y: number, z: number, w: number, d: number, h: number, role: Role = 'body') =>
  cut(
    x,
    y,
    z,
    [
      [-w / 2, 0],
      [0, h],
      [w / 2, 0],
      [w / 2, -0.2],
      [0, h - 0.2],
      [-w / 2, -0.2],
    ],
    d,
    role
  );
const slab = () => tray(0, 0, 0, 6, 5);
const brace = (z: number) => repeat(3, (i) => link(-2, 0.25 + i * 1.44, z, 2, 1.65 + i * 1.44, 0.1, 'detail'));
export const construction = [
  scene(
    'Excavator',
    'the bucket lifts a load',
    [
      ...machine,
      box(1, 1.33, 0, 1.84, 0.63, 1.62),
      link(1, 1.97, 0, 2.7, 4.1, 0.52, 'accent'),
      link(2.7, 4.1, 0, 4.1, 1, 0.4, 'accent'),
      cut(
        4.1,
        1,
        -0.7,
        [
          [-1, -0.7],
          [0.19, -0.7],
          [0.38, 0.05],
          [0, 0.26],
          [-0.36, -0.34],
        ],
        1.4,
        'accent'
      ),
      moving(disc(2.7, 4.05, 0.28, 0.18, 0.08, 'ink')),
    ].map((p) => (p.role === 'accent' ? moving(p) : p)),
    turn('z', 19, 1, 1.97, 0),
    'digger shovel'
  ),
  scene(
    'Bulldozer',
    'the blade rises',
    [
      ...machine,
      box(0.93, 1.33, 0, 1.6, 0.89, 1.92),
      ...[-1.59, 1.59].map((z) => link(1, 1.57, z, 2.82, 0.81, 0.21, 'accent')),
      cut(
        2.9,
        0.16,
        -1.79,
        [
          [0, 0],
          [0.42, 0],
          [0.22, 0.3],
          [0.09, 1.54],
          [-0.17, 1.54],
        ],
        3.58,
        'accent'
      ),
    ],
    [0, 0.56, 0],
    'dozer blade'
  ),
  scene(
    'Road roller',
    'the compactor rolls forward',
    [
      box(0, 1.98, 0, 5, 0.21, 1.94),
      panel(0, 2.19, 0, 1.76, 1.55, 1.88, [rect(0.18, 0.17, 1.4, 0.93, 'ink')]),
      ...[-1.84, 1.84].map((x) =>
        disc(x, 0.98, -1.29, 0.98, 2.58, 'accent', [dot(0.98, 0.98, 0.45, 'face'), dot(0.98, 0.98, 0.2)])
      ),
    ].map(moving),
    [1, 0, 0],
    'steamroller'
  ),
  scene(
    'Tower crane',
    'the hook hoists the beam',
    [
      tray(0, 0, 0, 2.55, 2.55),
      ...posts(0.38, 0.38, 5.03),
      ...repeat(4, (i) => link(-0.38, 0.19 + i * 1.1, 0.5, 0.38, 1.28 + i * 1.1, 0.11)),
      panel(0.38, 5.03, 0, 1.27, 0.91, 1.18, [rect(0.16, 0.14, 0.94, 0.54, 'ink')]),
      box(1.27, 6, 0, 7.44, 0.51, 0.78),
      box(-1.78, 5.15, 0, 1.28, 0.85, 1.27, 'detail'),
      link(-2.36, 6.52, 0, 0, 7.7, 0.1),
      link(0, 7.7, 0, 4.77, 6.52, 0.1),
      box(4, 2.63, 0, 0.09, 3.37, 0.09, 'ink'),
      box(4, 2.12, 0, 0.39, 0.51, 0.39, 'accent'),
      box(4, 1.83, 0, 2.62, 0.29, 0.77, 'accent'),
    ],
    [0, 1.48, 0],
    'hoist'
  ),
  scene(
    'Scaffolding',
    'the work platform rises',
    [
      slab(),
      ...posts(2, 0.85, 5.4, 0.11),
      ...brace(-0.85),
      ...brace(0.85),
      ...repeat(3, (i) => tray(0, 0.76 + i * 1.46, 0, 4.33, 1.51, [], i === 2 ? 'accent' : 'body')),
    ],
    [0, 1.14, 0],
    'platform'
  ),
  scene(
    'High-rise',
    'a new storey settles into place',
    [
      slab(),
      ...posts(1.8, 1.49, 6.91),
      ...repeat(5, (i) => [
        box(0, 0.18 + 1.32 * i, 0, 3.39, 1.13, 2.79, 'glass'),
        tray(0, 1.31 + 1.32 * i, 0, 4.31, 3.68, [], i === 4 ? 'accent' : 'body'),
      ]),
    ],
    [0, 0.84, 0],
    'building tower'
  ),
  scene(
    'Steel frame',
    'the upper girder lifts',
    [
      slab(),
      ...posts(2, 1.54, 5.6, 0.28),
      ...repeat(3, (i) =>
        [-1.54, 1.54].map((z) => box(0, 0.76 + i * 2, z, 3.72, 0.32, 0.24, i === 2 ? 'accent' : 'detail'))
      ),
      ...[-2, 2].map((x) => box(x, 5.27, 0, 0.22, 0.31, 2.8)),
    ],
    [0, 0.92, 0],
    'girder'
  ),
  scene(
    'Timber frame',
    'the rafters rise',
    [
      slab(),
      ...posts(2, 1.87, 2.9),
      ...repeat(5, (i) => roof(0, 2.91, -1.97 + i * 0.93, 4.64, 0.21, 1.52, 'accent')),
      ...[-2, 2].map((x) => box(x, 2.69, 0, 0.19, 0.21, 3.68)),
    ],
    [0, 0.6, 0],
    'house wood'
  ),
  scene(
    'Foundation',
    'the reinforcement cage extends',
    [
      tray(
        0,
        0,
        0,
        5.9,
        4.59,
        Array.from({ length: 9 }, (_, i) =>
          line([
            [0.34 + i * 0.65, 0.16],
            [0.34 + i * 0.65, 4.43],
          ])
        ),
        'body',
        1.21
      ),
      ...corners(1.76, 1.19).flatMap(([x, z]) => [
        box(x, 1.21, z, 0.68, 1.1, 0.68),
        ...[-0.22, 0.22].map((k) => drum(x + k, 2.31, z, 0.07, 0.75, 'accent')),
      ]),
    ],
    [0, 0.5, 0],
    'concrete rebar'
  ),
  scene(
    'Portal shed',
    'the roof panels lift',
    [
      tray(0, 0, 0, 5.42, 7.6),
      ...repeat(5, (i) => [
        ...[-2, 2].map((x) => box(x, 0, i * 1.52 - 3, 0.18, 2.88, 0.2)),
        ...(i > 2 ? [roof(0, 2.88, i * 1.52 - 3.1, 4.23, 0.2, 1.22)] : []),
      ]),
      ...repeat(3, (i) => roof(0, 3.08, -3.1 + i * 1.52, 4.7, 1.47, 1.36, 'accent')),
    ],
    [0, 0.87, 0],
    'hangar'
  ),
];
