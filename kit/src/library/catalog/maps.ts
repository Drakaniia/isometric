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
  line,
} from './parts.js';
import type { Decal, Role } from './parts.js';

import { pin } from './vehicles.js';
const scene = author('maps');
export const tree = (x: number, z: number, y = 0.18) => [
  drum(x, y, z, 0.16, 1.34),
  orb(x, y + 1.85, z, 0.84),
  orb(x, y + 2.54, z, 0.57, 'accent'),
];
const streets: Decal[] = [
  rect(0.2, 0.2, 2.6, 1.3),
  rect(3.17, 0.2, 1.62, 1.3),
  rect(0.2, 1.93, 1.18, 2.85),
  rect(1.78, 1.93, 3, 1.24),
  rect(1.78, 3.59, 3, 1.19),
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
      panel(1.24, 1.21, -1.18, 2.36, 0.84, 0.17),
      ...[-0.86, 0.86].map((dx) => box(1.24 + dx, 0.18, -0.78, 0.18, 0.77, 0.83)),
    ],
    [0.25, 0.08, 0],
    'bench garden'
  ),
  scene(
    'City map',
    'the location marker lifts',
    [
      tray(0, 0, 0, 5, 5, streets),
      ...repeat(3, (i) => box(i * 1.5 - 1.51, 0.18, -1.68, 1.13, 0.52 + i * 0.36, 1.17)),
      ...pin(0.65, 0.94).map(moving),
    ],
    [0, 0.66, 0],
    'buildings streets'
  ),
  scene(
    'Map app',
    'the destination pin bobs',
    [
      tray(
        0,
        0,
        0,
        5.56,
        7.12,
        [rect(0.19, 0.45, 5.18, 6.22, 'glass'), rect(2.23, 0.15, 1.1, 0.09, 'ink'), path],
        'detail',
        0.18
      ),
      ...pin(0.73, -2.37).map(moving),
    ],
    [0, 0.49, 0],
    'phone navigation'
  ),
  scene(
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
  scene(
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
  scene(
    'My location',
    'the compass needle finds north',
    [
      drum(0, 0, 0, 1.92, 0.43),
      cut(
        0,
        0.44,
        0,
        [
          [-1.23, 1.13],
          [-0.41, -1.55],
          [1.17, 1.29],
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
  scene(
    'Map layers',
    'the route layer separates',
    [
      tray(0, 0, 0, 5, 5),
      tray(0, 0.97, 0, 5, 5, streets),
      moving(tray(0, 1.97, 0, 5, 5, [path], 'glass')),
      ...pin(1.01, -1.31, 'accent', 2.15).map(moving),
    ],
    [0, 0.73, 0],
    'stack overlay'
  ),
];
