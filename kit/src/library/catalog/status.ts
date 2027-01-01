import {
  author,
  anatomy,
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
  spin,
  dot,
  rect,
  line,
  poly,
  grid,
  slots,
  textLines,
} from './parts.js';
import type { Point } from './parts.js';

const scene = author('status'),
  icon = author('status', 'icon');
const lockParts = [
  panel(0, 0, 0, 3.49, 1.97, 1.21, [dot(1.74, 0.77, 0.29), rect(1.62, 0.83, 0.24, 0.69, 'ink')], 'body', 0.31),
  arch(0, 2.61, -0.26, 1.29, 0.42, 0.52, 'accent'),
  ...[-1.08, 1.08].map((x) => box(x, 1.97, 0, 0.42, 0.64, 0.52, 'accent')),
];
const lock = scene(
  'Lock',
  'the shackle springs open',
  [tray(0, -0.19, 0, 5.24, 3.14), ...lockParts],
  [0, 0.76, 0],
  'password padlock'
);
const star = arc(0, 0, 2.17, 90, 414, 9).map(([x, y], i): Point => (i % 2 ? [x * 0.47, y * 0.47] : [x, y]));
const heart: Point[] = [[0, 0], ...arc(1, 1.93, 1.23, -35, 144), ...arc(-1, 1.93, 1.23, 36, 215)];
const flag: Point[] = [
  [-1, 0],
  [-0.1, 0.12],
  [0.83, -0.14],
  [1.64, 0],
  [1.64, 1.67],
  [0.83, 1.53],
  [-0.1, 1.79],
  [-1, 1.67],
];
const device = [
  panel(0, 0, 0, 3.22, 5.19, 0.52, [
    rect(0.19, 0.25, 2.84, 4.62, 'glass'),
    dot(1.61, 1.39, 0.54),
    rect(0.56, 2.52, 2.1, 0.46, 'ink'),
    ...Array.from({ length: 5 }, (_, i) => dot(0.91 + i * 0.34, 2.75, 0.08, 'face')),
  ]),
];
const keyRing = tilt(arch(0, 0, 0, 1.25, 0.55, 0.43, 'accent', 0, 359), 'x', 90, 0, 0, 0);
const signFace = [
  poly(
    [
      [0.44, 2.33],
      [1.37, 0.76],
      [2.32, 2.33],
    ],
    'face'
  ),
  line(
    [
      [1.37, 1.39],
      [1.37, 1.81],
    ],
    2
  ),
  dot(1.37, 2.04, 0.08),
  rect(0.79, 0.29, 1.18, 0.27, 'ink'),
];
export const status = [
  lock,
  anatomy(lock, [panel(0, 0.23, 0.7, 2.96, 0.61, 0.17, [slots(0.22, 0.12, 12, 0.23, 0.37, 'v', true)])]),
  scene(
    'Lighthouse',
    'the beacon sweeps the horizon',
    [
      drum(0, 0, 0, 2.08, 0.32),
      drum(0, 0.32, 0, 1.32, 1.17, 'body', 1.16),
      drum(0, 1.49, 0, 1.16, 0.82, 'accent', 1.05),
      drum(0, 2.31, 0, 1.05, 1.34, 'body', 0.86),
      panel(0, 0.32, 1.28, 0.53, 0.89, 0.13, [dot(0.38, 0.52, 0.055)], 'detail', 0.16),
      disc(0, 2.97, 0.94, 0.21, 0.1, 'detail', [dot(0.21, 0.21, 0.14)]),
      drum(0, 3.65, 0, 1.42, 0.24),
      drum(0, 3.89, 0, 0.87, 1.16, 'glass'),
      moving(disc(0, 4.46, 0.88, 0.41, 0.22, 'accent')),
      drum(0, 5.05, 0, 1.06, 0.8, 'body', 0.13),
    ],
    spin('y', 0, 4.46, 0),
    'navigation light'
  ),
  scene(
    'Security camera',
    'the camera scans the room',
    [
      drum(0, 0, 0, 1.19, 0.29),
      drum(0, 0.29, 0, 0.23, 2.24),
      ...[
        { ...panel(0, 2.53, 0, 1.71, 1.27, 3.18), decals: { right: [slots(1.92, 0.36, 6, 0.15, 0.55), dot(0.44, 0.63, 0.12)] } },
        disc(0, 3.16, 1.59, 0.57, 0.38, 'accent', [dot(0.57, 0.57, 0.39)]),
        box(0, 3.8, 0.22, 1.93, 0.17, 3.63),
      ].map((p) => moving(tilt(p, 'x', 21, 0, 2.53, 0))),
    ],
    turn('y', 42, 0, 2.53, 0),
    'surveillance cctv'
  ),
  scene(
    'Velvet rope',
    'the cord swings',
    [
      ...[-2.52, 2.52].flatMap((x) => [
        drum(x, 0, 0, 0.74, 0.21),
        drum(x, 0.21, 0, 0.14, 3.24),
        orb(x, 3.57, 0, 0.31),
      ]),
      arch(0, 4.82, -0.12, 2.99, 0.26, 0.24, 'accent', 211, 329),
    ],
    turn('x', 27, 0, 3.32, 0),
    'barrier'
  ),
  scene(
    'Authentication',
    'the verification badge pops out',
    [
      ...device,
      disc(0, 1.24, 0.26, 0.72, 0.28, 'accent', [
        line(
          [
            [0.33, 0.71],
            [0.61, 1.03],
            [1.12, 0.41],
          ],
          2.18
        ),
      ]),
    ],
    [0, 0, 0.65],
    'password login'
  ),
  author('status', 'scene', 'lying')(
    'Identity check',
    'the scanner crosses the card',
    [
      tray(0, 0, 0, 4.41, 3.11, [
        rect(0.29, 0.39, 1.42, 2.19, 'detail'),
        dot(0.99, 1.16, 0.44, 'face'),
        ...textLines(2.02, 0.49, 2.04, [1, 0.83, 0.92, 0.59], 0.43, 0.14, 'ink'),
      ]),
      box(-1.81, 0.26, 0, 0.14, 0.15, 3.67, 'accent'),
    ],
    [3.62, 0, 0],
    'id scan'
  ),
  icon(
    'Check',
    'the tick lifts',
    [
      cut(
        0,
        0,
        0,
        [
          [-2, 0],
          [-1.39, 0.61],
          [-0.51, -0.26],
          [1.75, 2],
          [2.39, 1.36],
          [-0.51, -1.54],
        ],
        0.54,
        'accent'
      ),
    ],
    [0, 0.47, 0],
    'success done'
  ),
  author('status', 'icon', 'lying')('Star', 'the star spins', [cut(0, 0, 0, star, 0.47, 'accent', 'y')], turn('y', 72, 0, 0, 0), 'favorite'),
  icon(
    'Bolt',
    'the lightning bolt strikes',
    [
      cut(
        0,
        0,
        0,
        [
          [-0.37, 0],
          [1.52, 2.76],
          [0.39, 2.76],
          [0.67, 4.43],
          [-1.41, 1.69],
          [-0.13, 1.69],
        ],
        0.51,
        'accent'
      ),
    ],
    [-0.21, -0.63, 0],
    'lightning power'
  ),
  icon('Lock', 'the lock opens', lockParts, [0, 0.67, 0], 'privacy secure'),
  icon('Heart', 'the heart beats forward', [cut(0, 0, 0, heart, 0.93, 'accent')], [0, 0.29, 0.39], 'love like'),
  author('status', 'icon', 'lying')(
    'Key',
    'the key slides into place',
    [
      keyRing,
      cut(
        0,
        -0.43,
        0,
        [
          [1.19, -0.29],
          [4.12, -0.29],
          [4.12, 0.87],
          [3.49, 0.87],
          [3.49, 0.29],
          [2.91, 0.29],
          [2.91, 0.87],
          [2.32, 0.87],
          [2.32, 0.29],
          [1.19, 0.29],
        ],
        0.43,
        'accent',
        'y'
      ),
    ],
    [0.93, 0, 0],
    'access'
  ),
  icon(
    'Lightbulb',
    'the bulb springs up',
    [
      ...repeat(3, (i) => drum(0, i * 0.29, 0, 0.61, 0.28, 'detail')),
      drum(0, 0.87, 0, 0.55, 0.52, 'accent', 0.94),
      orb(0, 2.31, 0, 1.34, 'accent'),
    ],
    [0, 0.46, 0],
    'idea'
  ),
  icon(
    'Wet floor sign',
    'the sign folds open',
    [
      tilt(panel(0, 0, -1.21, 2.73, 3.29, 0.21), 'x', 21, 0, 0, -1.21),
      tilt(panel(0, 0, 1.21, 2.73, 3.29, 0.21, signFace, 'accent'), 'x', -21, 0, 0, 1.21),
    ],
    turn('x', -13, 0, 3.07, 0),
    'caution warning'
  ),
  icon(
    'Traffic cone',
    'the cone lifts off its base',
    [
      tray(0, 0, 0, 3.27, 3.27, [], 'detail', 0.29),
      drum(0, 0.29, 0, 1.31, 1.51, 'accent', 0.85),
      moving(drum(0, 1.8, 0, 0.85, 0.81, 'face', 0.61)),
      drum(0, 2.61, 0, 0.61, 1.39, 'accent', 0.19),
    ].map((p, i) => (i ? moving(p) : p)),
    [0, 0.41, 0],
    'construction warning'
  ),
  icon(
    'Flag',
    'the flag swings in the breeze',
    [
      drum(-1.22, 0, 0, 0.84, 0.31),
      drum(-1.22, 0.31, 0, 0.16, 4.19),
      orb(-1.22, 4.51, 0, 0.29),
      cut(0, 2.39, -0.12, flag, 0.24, 'accent'),
    ],
    turn('y', 26, -1.22, 2.4, 0),
    'milestone'
  ),
  icon(
    'Battery',
    'the last cell pops into place',
    [
      panel(0, 0, 0, 4.44, 2.42, 1.14, grid(0.26, 0.29, 4, 1, 0.81, 1.83, 0.23, { fill: 'face', stroke: true })),
      box(2.41, 0.67, 0, 0.38, 1.08, 0.67, 'detail'),
      ...repeat(4, (i) => panel(i * 1.04 - 1.55, 0.29, 0.64, 0.78, 1.82, 0.14, [], 'accent')).map((p, i) =>
        i === 3 ? moving(p) : p
      ),
    ],
    [0, 0, 0.47],
    'charge'
  ),
  icon(
    'Sprout',
    'the leaves grow',
    [
      drum(0, 0, 0, 1.14, 0.72, 'body', 0.44),
      drum(0, 0.72, 0, 0.12, 1.51, 'detail'),
      ...[-1, 1].map((k) =>
        cut(
          0,
          2.16,
          -0.13,
          [
            [0, 0],
            [0.39 * k, 0.8],
            [1.97 * k, 1.17],
            [1.53 * k, 0.19],
            [0.67 * k, -0.16],
          ],
          0.26,
          'accent'
        )
      ),
    ],
    [0, 0.32, 0],
    'plant seedling'
  ),
];
