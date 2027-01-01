import {
  author,
  block as box,
  panel,
  tray,
  drum,
  disc,
  orb,
  cut,
  arc,
  arch,
  tilt,
  moving,
  repeat,
  turn,
  link,
  rect,
  dot,
  grid,
  tickRing,
  line,
} from './parts.js';
import type { Decal, Role } from './parts.js';

import { pin } from './vehicles.js';
const scene = author('maps');
const flatMapScene = author('maps', 'scene', 'lying');
export const tree = (x: number, z: number, y = 0.18) => [
  drum(x, y, z, 0.16, 1.34),
  orb(x, y + 1.85, z, 0.84),
  orb(x, y + 2.54, z, 0.57, 'accent'),
];
const streets: Decal[] = [
  rect(0.2, 0.2, 2.31, 0.81, 'detail'),
  rect(2.91, 0.2, 1.89, 0.81, 'detail'),
  rect(0.2, 1.39, 2.31, 0.89),
  rect(2.91, 1.39, 1.89, 0.89),
  rect(0.2, 2.68, 0.3, 2.12),
  rect(0.9, 2.68, 1.61, 2.12, 'detail'),
  rect(2.91, 2.68, 1.89, 1.04),
  rect(2.91, 4.1, 1.89, 0.7, 'detail'),
];
const path = line(
  [
    [0.7, 3.64],
    [0.7, 2.48],
    [2.71, 2.48],
    [2.71, 1.19],
    [3.51, 1.19],
  ],
  2
);
const sign = (y: number, angle: number, role: Role) =>
  tilt(
    cut(
      0,
      y,
      -0.16,
      [
        [-1.67, 0],
        [1.34, 0],
        [1.91, 0.4],
        [1.34, 0.8],
        [-1.67, 0.8],
      ],
      0.32,
      role
    ),
    'y',
    angle,
    0,
    0,
    0
  );
const wheel = [
  arch(0, 3.43, 0, 2.74, 0.16, 0.19, 'detail', 0, 359),
  ...repeat(8, (i) => {
    const [x, y] = arc(0, 3.43, 2.66, i * 45, i * 45, 1)[0];
    return [link(0, 3.43, 0.28, x, y, 0.1), drum(x, y - 0.39, 0.73, 0.36, 0.49, 'accent')];
  }),
].map(moving);
export const maps = [
  scene(
    'Ferris wheel',
    'the gondolas turn around the hub',
    [
      tray(0, 0, 0, 5.79, 2.81),
      ...wheel,
      ...[-1.41, 1.41].map((x) => link(x, 0.18, 1, 0, 3.43, 0.19)),
      disc(0, 3.43, 1.11, 0.39, 0.2, 'face'),
    ],
    turn('z', 45, 0, 3.43, 0),
    'fairground'
  ),
  scene(
    'Telescope',
    'the scope tilts skyward',
    [
      ...[-1.57, 1.57].map((x) => link(x, 0, 0, 0, 3, 0.17)),
      tilt(link(1.62, 0, 0, 0, 3, 0.17), 'y', 90, 0, 3, 0),
      drum(0, 3, 0, 0.47, 0.56),
      ...[
        drum(0, 2.1, 0, 0.29, 0.93, 'detail'),
        drum(0, 3.03, 0, 0.63, 2.42),
        drum(0, 5.45, 0, 0.81, 0.79, 'accent'),
        drum(0, 6.24, 0, 0.69, 0.11, 'ink'),
      ].map((p) => moving(tilt(p, 'z', -74, 0, 4, 0))),
    ],
    turn('z', 22, 0, 4, 0),
    'astronomy sky'
  ),
  scene(
    'Park',
    'the tree crowns sway',
    [
      tray(0, 0, 0, 6.8, 5.4, [
        rect(0.08, 4.15, 6.64, 1.11, 'detail'),
        ...Array.from({ length: 4 }, (_, i) => rect(0.36 + i * 1.65, 4.68, 0.93, 0.09)),
      ]),
      ...tree(-2, -1.43),
      ...tree(-1.73, 0.67),
      box(1.24, 0.95, -0.78, 2.36, 0.23, 1),
      panel(1.24, 1.18, -1.18, 2.36, 0.84, 0.17, [
        line([[0.1, 0.42], [2.26, 0.42]], 0.8, 'soft'), dot(0.21, 0.21, 0.04), dot(2.15, 0.21, 0.04),
      ]),
      ...[-0.86, 0.86].map((dx) => box(1.24 + dx, 0.18, -0.78, 0.18, 0.77, 0.83)),
    ],
    [0.25, 0.08, 0],
    'bench garden'
  ),
  flatMapScene(
    'City map',
    'the location marker lifts',
    [
      tray(0, 0, 0, 5, 5, streets),
      ...[-1.72, -0.63, 1.33].map((x, i) => ({
        ...box(x, 0.18, -1.9, 0.95, 0.57 + i * 0.33, 0.77),
        decals: {
          front: grid(0.12, 0.14, 3, i + 1, 0.17, 0.19, 0.1),
          right: grid(0.16, 0.14, 2, i + 1, 0.17, 0.19, 0.1),
          top: [rect(0.12, 0.12, 0.71, 0.53, 'detail')],
        },
      })),
      ...pin(0.73, 1.41).map(moving),
    ],
    [0, 0.66, 0],
    'buildings streets'
  ),
  flatMapScene(
    'Map app',
    'the destination pin bobs',
    [
      tray(
        0,
        0,
        0,
        5.56,
        7.12,
        [
          rect(0.19, 0.45, 5.18, 6.22, 'face', 0.19), rect(2.23, 0.15, 1.1, 0.09, 'ink'),
          rect(0.38, 0.65, 2.13, 0.34, 'detail'), rect(2.91, 0.65, 2.26, 0.34, 'detail'),
          rect(0.38, 1.39, 2.13, 0.89), rect(2.91, 1.39, 2.26, 0.89, 'detail'),
          rect(0.9, 2.68, 1.61, 1.26, 'detail'), rect(2.91, 2.68, 2.26, 1.26),
          rect(0.4, 4.3, 2.11, 0.48), rect(2.91, 4.3, 2.26, 0.48, 'detail'),
          path, dot(0.7, 3.64, 0.15, 'accent'),
          rect(0.42, 5.06, 4.72, 1.31, 'body', 0.16), dot(1.03, 5.71, 0.29, 'accent'),
          line([[1.65, 5.52], [4.36, 5.52]], 1.4), line([[1.65, 5.94], [3.26, 5.94]], 1, 'soft'),
          rect(2.1, 6.85, 1.36, 0.07, 'ink'),
        ],
        'detail',
        0.18
      ),
      ...pin(0.73, -2.37).map(moving),
    ],
    [0, 0.49, 0],
    'phone navigation'
  ),
  flatMapScene(
    'Geofence',
    'the marker bobs above the boundary',
    [
      drum(0, 0, 0, 2.83, 0.18),
      drum(0, 0.18, 0, 2.16, 0.12, 'accent'),
      drum(0, 0.3, 0, 1.99, 0.08, 'face'),
      ...pin(0, 0, 'accent', 0.38).map(moving),
      ...repeat(3, (i) => drum(i * 1.68 - 1.68, 0.38, i === 1 ? 1.39 : -0.45, 0.19, 0.18, 'accent')),
    ],
    [0, 0.55, 0],
    'zone boundary'
  ),
  flatMapScene(
    'Delivery route',
    'the parcel travels towards the pin',
    [
      tray(
        0,
        0,
        0,
        6.91,
        2.11,
        Array.from({ length: 4 }, (_, i) =>
          line(
            [
              [1.99 + i * 0.89, 0.77],
              [2.36 + i * 0.89, 1.05],
              [1.99 + i * 0.89, 1.36],
            ],
            2
          )
        )
      ),
      ...pin(2.53, 0),
      moving(box(-2.46, 0.18, 0, 1.41, 1.29, 1.37)),
      moving(box(-2.46, 1.47, 0, 1.45, 0.04, 0.33, 'accent')),
    ],
    [2.74, 0, 0],
    'shipping'
  ),
  flatMapScene(
    'My location',
    'the compass needle finds north',
    [
      { ...drum(0, 0, 0, 1.92, 0.43), decals: { top: [tickRing(1.92, 1.92, 1.82, 32, 4, 0.19)] } },
      cut(
        0,
        0.44,
        0,
        [
          [-1.05, 1.08],
          [0, -1.49],
          [1.05, 1.08],
          [0, 0.63],
        ],
        0.24,
        'accent',
        'y'
      ),
    ],
    turn('y', 73, 0, 0, 0),
    'navigation gps'
  ),
  scene(
    'Signpost',
    'the top pointer swings around',
    [tray(0, 0, 0, 2.8, 2.8), drum(0, 0.18, 0, 0.15, 4.84), sign(2.53, 180, 'body'), sign(3.79, 90, 'accent')],
    turn('y', -72, 0, 4, 0),
    'directions'
  ),
  flatMapScene(
    'Map layers',
    'the route layer separates',
    [
      tray(0, 0, 0, 5, 5),
      tray(0, 0.97, 0, 5, 5, streets),
      moving(tray(0, 1.97, 0, 5, 5, [path, dot(0.7, 3.64, 0.13, 'accent')], 'glass')),
      ...pin(1.01, -1.31, 'accent', 2.15).map(moving),
    ],
    [0, 0.73, 0],
    'stack overlay'
  ),
];
