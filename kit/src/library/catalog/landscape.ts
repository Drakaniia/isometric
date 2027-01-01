import {
  author,
  block as box,
  panel,
  tray,
  drum,
  disc,
  orb,
  cut,
  arch,
  moving,
  repeat,
  turn,
  link,
  dot,
  rect,
  line,
  slots,
  grid,
} from './parts.js';

import { roof, posts } from './construction.js';
import { chassis, cab } from './vehicles.js';
const farm = author('farm'),
  holiday = author('christmas');
const barn = [
  {
    ...box(0, 0, 0, 4, 2.4, 4.42),
    decals: {
      front: [slots(0.19, 0.13, 15, 0.26, 2.11), rect(1, 0.61, 2, 1.79, 'ink')],
      right: [slots(0.19, 0.14, 16, 0.27, 2.12), ...grid(0.48, 0.56, 3, 1, 0.9, 0.84, 0.38, { stroke: true })],
    },
  },
  cut(
    0,
    2.4,
    -2.2,
    [
      [-2, 0],
      [0, 1.49],
      [2, 0],
    ],
    4.4
  ),
];
const tank = (x: number, z: number) => [
  ...repeat(4, i => drum(x, i * 0.775, z, 1, 0.775, i === 0 ? 'detail' : 'body')),
  drum(x, 3.1, z, 1.1, 0.84, 'accent', 0.14),
];
const pine = (x: number, z: number) => [
  drum(x, 0, z, 0.3, 1.36),
  ...repeat(3, (i) => drum(x, 1 + i * 0.88, z, 1.68 - 0.31 * i, 1.71, 'body', 0.07)),
  orb(x, 4.62, z, 0.29, 'accent'),
];
const present = (x: number, y: number, z: number) => [
  box(x, y, z, 0.87, 0.86, 0.87),
  box(x, y, z, 0.19, 0.89, 0.91, 'accent'),
];
const wagon = [
  tray(0, 0.78, 0, 4, 2.53),
  ...[-1.39, 1.39].flatMap((x) =>
    [-1.12, 0.86].map((z) => disc(x, 0.39, z, 0.39, 0.26, 'ink', [dot(0.39, 0.39, 0.19, 'face')]))
  ),
];
export const landscape = [
  farm(
    'Tree',
    'the canopy sways',
    [
      tray(0, 0, 0, 3.4, 3.4),
      drum(0, 0.18, 0, 0.38, 2.58, 'body', 0.2),
      ...[-0.77, 0.77].map((x) => link(0, 1.47, 0, x, 2.53, 0.19)),
      orb(-0.78, 3, 0, 1.11, 'accent'),
      orb(0.78, 3, 0, 1.14, 'accent'),
      orb(0, 4.07, 0, 1.17, 'accent'),
    ],
    turn('z', -9, 0, 1, 0),
    'forest'
  ),
  farm(
    'Combine harvester',
    'the cutter lifts',
    [
      ...chassis(5),
      ...cab(1.18),
      box(-1.03, 0.98, 0, 2.41, 2.26, 2.31),
      box(-0.54, 3.24, 1.52, 3.42, 0.24, 0.24),
      disc(3.21, 0.62, -2.37, 0.57, 4.74, 'accent'),
      ...repeat(9, (i) => box(3.72, 0.21, i * 0.53 - 2.11, 0.55, 0.14, 0.14, 'accent')),
    ],
    [0, 0.61, 0],
    'crop wheat'
  ),
  farm(
    'Barn',
    'the barn door slides open',
    [
      ...barn,
      roof(0, 2.57, -2.42, 4.62, 4.84, 1.73),
      ...[-0.5, 0.5].map(x => panel(x, 0, 2.28, 0.99, 1.78, 0.14, [
        line([[0.1, 0.13], [0.89, 1.65]]), line([[0.89, 0.13], [0.1, 1.65]]),
      ], x < 0 ? 'face' : 'accent', 0.03)),
      box(0, 3.79, 0, 0.77, 0.94, 0.88),
      roof(0, 4.79, -0.54, 1.11, 1.08, 0.44),
    ],
    [0.96, 0, 0],
    'stable'
  ),
  farm(
    'Grain silos',
    'the lids lift',
    [
      ...tank(-1.51, 0),
      ...tank(1.51, 0),
      box(0, 0, 0, 0.48, 5.04, 0.46),
      ...[-1.5, 1.5].map((x) => link(0, 5, 0, x, 4.12, 0.13)),
    ],
    [0, 0.37, 0],
    'storage'
  ),
  farm(
    'Water tower',
    'the tank lid opens',
    [
      ...posts(1.06, 1.06, 3.76),
      link(-1, 0, 1.23, 1, 3.7, 0.16),
      link(1, 0, 1.23, -1, 3.7, 0.16),
      drum(0, 3.76, 0, 2, 0.24),
      drum(0, 4, 0, 1.7, 0.31, 'detail'),
      drum(0, 4.31, 0, 1.7, 1.35),
      drum(0, 5.66, 0, 1.7, 0.31, 'detail'),
      drum(0, 5.97, 0, 1.74, 0.58, 'accent', 0.19),
    ],
    [0, 0.51, 0],
    'tank'
  ),
  farm(
    'Greenhouse',
    'the roof vents open',
    [
      tray(0, 0, 0, 5.73, 5.62),
      ...repeat(2, (i) => [
        box(i * 2.47 - 1.24, 0.18, 0, 2.44, 2.12, 4.62, 'glass'),
        ...repeat(4, (j) =>
          roof(i * 2.47 - 1.24, 2.49, j * 1.15 - 2.3, 2.44, 1.12, 0.91, i === 1 ? 'accent' : 'face')
        ),
      ]),
    ],
    [0, 0.67, 0],
    'plants'
  ),
  farm(
    'Vertical farm',
    'the growing trays slide out',
    [
      ...posts(1.79, 0.81, 5),
      ...repeat(4, (i) =>
        [
          tray(0, 0.15 + 1.24 * i, 0, 3.32, 1.43, [], 'detail'),
          ...repeat(4, (j) => [
            drum(j * 0.77 - 1.16, 0.33 + 1.24 * i, 0, 0.21, 0.42, 'accent', 0.36),
            ...[-1, 1].map(s => link(j * 0.77 - 1.16, 0.75 + 1.24 * i, 0, j * 0.77 - 1.16 + s * 0.21, 1.07 + 1.24 * i, 0.13)),
          ]),
        ].map((p) => (i === 2 ? moving(p) : p))
      ),
    ],
    [0, 0, 1.3],
    'hydroponics'
  ),
  farm(
    'Centre pivot',
    'the irrigation arm sweeps the field',
    [
      tray(0, 0, 0, 7.19, 4.17, [slots(0.21, 0.26, 14, 0.49, 3.61)]),
      drum(-2.9, 0.18, 0, 0.25, 2.39),
      box(0, 2.31, 0, 5.8, 0.18, 0.21, 'accent'),
      ...repeat(5, (i) => drum(i * 1.28 - 2.14, 1.52, 0, 0.08, 0.79, 'accent')),
    ],
    turn('y', -18, -2.9, 2.4, 0),
    'irrigation crops'
  ),
  farm(
    'Beehive',
    'the bees take flight',
    [
      tray(0, 0, 0, 3.28, 3.26),
      ...repeat(3, (i) => panel(0, 0.18 + 0.89 * i, 0, 2.74, 0.89, 2.6, [rect(0.78, 0.34, 1.18, 0.2, 'ink')])),
      tray(0, 2.85, 0, 3.04, 3.11),
      ...repeat(3, (i) => {
        const x = i * 1.35 - 1.34, y = 3.42 + i * 0.38;
        return [
          disc(x, y, 0.36, 0.24, 0.26, 'accent', [line([[0.24, 0.03], [0.24, 0.45]], 1.6)]),
          ...[-0.13, 0.13].map(dx => disc(x + dx, y + 0.24, 0.46, 0.13, 0.07, 'glass')),
        ].map(moving);
      }),
    ],
    [0.74, 0.37, -0.39],
    'honey'
  ),
  farm(
    'Chicken coop',
    'the hatch slides up',
    [
      ...posts(1.51, 1.26, 1.3),
      panel(0, 1.3, 0, 3.41, 1.95, 2.87, [rect(1.13, 0.74, 1.16, 1.21, 'ink')]),
      roof(0, 3.43, -1.7, 3.91, 3.4, 1.27),
      panel(0, 1.3, 1.53, 1.17, 1.21, 0.17, [], 'accent'),
      ...repeat(5, (i) => box(0, 1 - i * 0.23, 1.89 + i * 0.37, 1.18, 0.17, 0.37)),
    ],
    [0, 1.17, 0],
    'hen poultry'
  ),
  author('military')(
    'Stealth bomber',
    'the flying wing banks',
    [
      cut(
        0,
        0,
        0,
        [
          [0, -2.93],
          [5.4, 1.8],
          [2.29, 1.09],
          [1.5, 1.86],
          [0.82, 1.4],
          [0, 2.02],
          [-0.82, 1.4],
          [-1.5, 1.86],
          [-2.29, 1.09],
          [-5.4, 1.8],
        ],
        0.27,
        'detail',
        'y'
      ),
      panel(0, 0.27, -0.98, 0.91, 0.51, 1.68, [], 'accent'),
    ].map(moving),
    turn('z', 15, 0, 0, 0),
    'aircraft jet'
  ),
  holiday(
    'Christmas tree',
    'the tree topper bobs',
    [...pine(0, 0), ...present(-1.21, 0, 1.55), ...present(0.47, 0, 1.68), ...present(1.64, 0, 0.63)].map(
      (p, i) => (i === 4 ? moving(p) : p)
    ),
    [0, 0.48, 0],
    'gifts'
  ),
  holiday(
    'Fireplace',
    'the flames flicker',
    [
      panel(0, 0, 0, 4.77, 3.43, 1.81, [rect(0.8, 1, 3.17, 2.43, 'ink', 0.45), ...grid(0.31, 0.29, 5, 1, 0.73, 0.46, 0.12)]),
      tray(0, 3.43, 0, 5.34, 2.17),
      tray(0, 0, 1.4, 4.69, 0.99, [], 'detail'),
        ...repeat(3, (i) => cut(i * 0.71 - 0.71, 0.18, 1.07, [
          [-0.34, 0.41], [-0.06, i === 1 ? 1.78 : 1.16], [0.12, 0.64], [0.27, 0.83],
          [0.34, 0.39], [0.2, 0.09], [0, 0], [-0.21, 0.08],
        ], 0.21, 'accent')),
      disc(0, 4.3, 0, 0.78, 0.46, 'body', [dot(0.78, 0.78, 0.43, 'face')]),
    ],
    [0, 0.33, 0],
    'fire mantel'
  ),
  holiday(
    'Sleigh',
    'the runners glide',
    [
      ...[-0.83, 0.83].flatMap((z) => [
        box(0, 0, z, 4, 0.19, 0.17),
        arch(2, 0.55, z - 0.09, 0.55, 0.17, 0.18, 'detail', -90, 94),
      ]),
      ...[-1, 1].map((x) => box(x, 0.19, 0, 0.23, 0.61, 1.76)),
      cut(
        0,
        0.8,
        -1.14,
        [
          [-2.22, 0],
          [2, 0],
          [2.22, 1.3],
          [1.57, 0.62],
          [-1.51, 0.62],
          [-2.17, 1.92],
        ],
        2.28,
        'accent'
      ),
      ...present(-0.56, 1.42, 0),
    ].map(moving),
    [1.24, 0.2, 0],
    'sled santa'
  ),
  holiday(
    'Christmas cart',
    'the gifts roll along',
    [
      ...wagon,
      ...repeat(3, (i) => present(i * 1.13 - 1.06, 0.96, 0.47)),
      ...present(0.08, 1.82, 0.47),
      box(-1.89, 0.96, 0, 0.16, 2.73, 2),
    ].map(moving),
    [1.13, 0, 0],
    'wagon gifts'
  ),
];
