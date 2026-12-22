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
  tilt,
  moving,
  repeat,
  turn,
  spin,
  dot,
  rect,
  line,
  plus,
} from './parts.js';
import type { Point } from './parts.js';

import { posts, roof } from './construction.js';
const scene = author('health');
const trace = line(
  [
    [0.37, 1.77],
    [1.16, 1.77],
    [1.58, 1.21],
    [2.01, 2.41],
    [2.52, 0.62],
    [2.94, 1.99],
    [3.42, 1.43],
    [3.86, 1.77],
  ],
  2.28
);
const pediment = [
  tray(0, 0, 0, 6.38, 4.83),
  box(-1.27, 0.18, 0, 3.09, 4.11, 3.83),
  ...repeat(3, (i) => box(-1.27, 0.84 + i * 1.06, 1.93, 2.64, 0.61, 0.11, 'detail')),
  panel(1.4, 0.18, 0, 2.19, 2.31, 3.81, [rect(0.5, 0.76, 1.19, 1.55, 'glass')]),
  box(1.4, 1.84, 2.18, 2.39, 0.16, 0.63),
];
const cross: Point[] = [
  [-0.27, -0.82],
  [0.27, -0.82],
  [0.27, -0.27],
  [0.82, -0.27],
  [0.82, 0.27],
  [0.27, 0.27],
  [0.27, 0.82],
  [-0.27, 0.82],
  [-0.27, 0.27],
  [-0.82, 0.27],
  [-0.82, -0.27],
  [-0.27, -0.27],
];
const grip = (y: number) => [
  ...[-0.77, 0.77].map((x) => box(x, y, 0, 0.19, 0.62, 0.29)),
  box(0, y + 0.62, 0, 1.73, 0.21, 0.29),
];
const capsule = (x: number, z: number) => [
  disc(x, 0.32, z, 0.31, 0.61, 'accent'),
  disc(x, 0.32, z + 0.61, 0.31, 0.61, 'face'),
];
const dna = repeat(10, (i) => {
  const t = (i * Math.PI) / 5,
    x = Math.cos(t) * 1.32,
    z = Math.sin(t) * 1.32,
    y = 0.54 + i * 0.56;
  return [
    tilt(box(0, y - 0.06, 0, 2.62, 0.12, 0.12), 'y', -i * 36, 0, y, 0),
    orb(x, y, z, 0.29, 'accent'),
    orb(-x, y, -z, 0.29, 'detail'),
  ];
});
const ring = repeat(8, (i) =>
  tilt(arch(0, 0, -0.31, 2.31, 0.91, 0.62, i % 2 ? 'accent' : 'face', i * 45, i * 45 + 44.96), 'x', 90, 0, 0, 0)
);
export const health = [
  scene(
    'Hospital bed',
    'the headrest tilts up',
    [
      ...posts(2.01, 1.14, 1, 0.16),
      tray(0, 1, 0, 4.68, 2.69, [], 'detail'),
      box(0.68, 1.18, 0, 3.23, 0.61, 2.61, 'face', 0.15),
      box(-1.64, 1.18, 0, 1.39, 0.61, 2.61, 'accent', 0.16),
      box(-2.56, 0.21, 0, 0.17, 2.48, 2.83),
    ],
    turn('z', -32, -0.94, 1.18, 0),
    'patient ward'
  ),
  scene(
    'Hospital',
    'the rooftop cross rises',
    [...pediment, cut(-1.23, 5.11, -0.21, cross, 0.42, 'accent')],
    [0, 0.54, 0],
    'clinic emergency'
  ),
  scene(
    'MRI scanner',
    'the patient table slides in',
    [
      tray(0, 0, 0, 5.91, 7.32),
      panel(0, 0.18, -1.72, 4.97, 4.56, 2.37, [], 'body', 0.67),
      disc(0, 2.41, -0.53, 2.14, 0.27, 'face', [dot(2.14, 2.14, 1.55, 'ink'), dot(2.14, 2.14, 1.21, 'detail')]),
      box(0, 0.18, 1.87, 0.88, 1.58, 1.11),
      // The table enters the opening painted on the scanner face.
      { ...tray(0, 1.76, 1.67, 1.53, 3.82, [], 'accent', 0.31), bias: 6 },
    ],
    [0, 0, -1.62],
    'radiology scan'
  ),
  scene(
    'Microscope',
    'the lens lowers towards the slide',
    [
      tray(0, 0, 0, 4.26, 3.44, [], 'body', 0.39),
      box(-1.68, 0.39, 0, 0.46, 3.88, 0.73),
      box(-0.68, 3.89, 0, 1.61, 0.38, 0.74),
      tray(0.19, 1.54, 0, 3.14, 2.48, [rect(0.77, 0.81, 1.61, 0.84, 'glass')]),
      drum(0.69, 2.41, 0, 0.36, 0.83, 'accent'),
      drum(0.69, 3.24, 0, 0.63, 1.81),
      drum(0.69, 5.05, 0, 0.41, 0.61, 'detail'),
      disc(-1.66, 2.64, 0.38, 0.43, 0.37, 'detail'),
    ],
    [0, -0.51, 0],
    'laboratory'
  ),
  scene(
    'Syringe',
    'the plunger presses in',
    [
      disc(0, 1.1, -2.46, 0.69, 0.23, 'accent'),
      disc(0, 1.1, -2.23, 0.21, 1.26, 'accent'),
      disc(0, 1.1, -0.97, 0.96, 0.16),
      disc(0, 1.1, -0.81, 0.66, 3.02, 'glass'),
      disc(0, 1.1, 2.21, 0.27, 0.49, 'detail'),
      disc(0, 1.1, 2.7, 0.06, 1.58, 'ink'),
    ],
    [0, 0, 0.74],
    'injection'
  ),
  scene(
    'Pill bottle',
    'the cap lifts',
    [
      drum(0, 0, 0, 1.14, 2.77),
      drum(0, 2.77, 0, 1.14, 0.5, 'body', 0.78),
      drum(0, 3.27, 0, 0.78, 0.41),
      moving(drum(0, 3.68, 0, 0.94, 0.43, 'accent')),
      cut(0, 1.38, 1.14, cross, 0.1, 'accent'),
      ...capsule(1.57, 0.5),
      ...capsule(-1.41, 0.81),
    ],
    [0, 0.51, 0],
    'medicine prescription'
  ),
  scene(
    'First aid kit',
    'the handle pulls up',
    [
      panel(0, 0, 0, 4.87, 3.22, 1.79, [plus(2.44, 1.83, 1.01)], 'body', 0.36),
      ...grip(3.22).map(moving),
      ...[-1.39, 1.39].map((x) => box(x, 2.71, 0.96, 0.53, 0.51, 0.16, 'accent')),
    ],
    [0, 0.43, 0],
    'medical emergency'
  ),
  scene(
    'Stethoscope',
    'the chest piece lifts',
    [
      arch(-1.39, 3.99, 0, 1.36, 0.2, 0.27, 'detail', 180, 360),
      ...[-2.64, -0.14].map((x) => drum(x, 3.99, 0.14, 0.21, 0.61)),
      box(-1.39, 1.59, 0.13, 0.21, 1.12, 0.23, 'ink'),
      arch(0.18, 1.59, 0, 1.67, 0.2, 0.26, 'ink', 180, 360),
      disc(1.74, 2.18, -0.12, 0.84, 0.52, 'accent', [dot(0.84, 0.84, 0.61, 'face')]),
    ],
    [0, 0.17, 0.39],
    'doctor heartbeat'
  ),
  scene(
    'IV drip',
    'a droplet falls',
    [
      ...repeat(3, (i) => tilt(box(0, 0, 0, 3.4, 0.19, 0.21), 'y', i * 60, 0, 0, 0)),
      drum(0, 0.19, 0, 0.12, 5.71),
      box(0, 5.9, 0, 3.24, 0.16, 0.19),
      box(0.99, 5.39, 0, 0.11, 0.51, 0.14),
      panel(0.99, 3.04, 0, 1.44, 2.35, 0.54, [rect(0.21, 0.72, 1.02, 1.34, 'glass')]),
      drum(0.99, 2.57, 0, 0.19, 0.47),
      orb(0.99, 2.27, 0, 0.16, 'accent'),
    ],
    [0, -1.31, 0],
    'infusion'
  ),
  scene(
    'Patient monitor',
    'the pulse crosses the display',
    [
      tray(0, 0, 0, 3.28, 1.97),
      box(0, 0.18, 0, 0.53, 0.59, 0.67),
      panel(0, 0.77, 0, 5.48, 3.22, 1.34, [
        rect(0.19, 0.29, 3.97, 2.62, 'glass'),
        trace,
        dot(4.78, 1, 0.39),
        rect(4.44, 1.91, 0.66, 0.23),
        rect(4.44, 2.47, 0.66, 0.23),
      ]),
      ...grip(3.99),
      disc(-2.31, 2.22, 0.68, 0.15, 0.16, 'accent'),
    ],
    [3.43, 0, 0],
    'ecg heartbeat'
  ),
  scene(
    'DNA',
    'the double helix rotates',
    [drum(0, 0, 0, 1.71, 0.22), ...dna.map(moving)],
    spin('y', 0, 0, 0),
    'genetics helix'
  ),
  scene(
    'Lifeguard tower',
    'the warning flag swings',
    [
      ...posts(1, 1, 2.62),
      tray(0, 2.62, 0, 3.27, 3.28),
      panel(0, 2.8, -0.33, 2.41, 1.86, 2.18, [rect(0.29, 0.31, 1.83, 0.68, 'ink')]),
      roof(0, 4.86, -1.67, 2.97, 2.69, 0.96),
      ...repeat(6, (i) => box(0, 2.23 - i * 0.43, 1.86 + i * 0.39, 1.39, 0.14, 0.41)),
      drum(1.51, 2.8, 1.41, 0.07, 3.31),
      cut(
        1.51,
        5.09,
        1.41,
        [
          [0, 0],
          [1.54, 0.5],
          [0, 1],
        ],
        0.11,
        'accent'
      ),
    ],
    turn('y', 49, 1.51, 5.09, 1.41),
    'beach rescue'
  ),
  scene('Lifebuoy', 'the life ring turns', ring.map(moving), turn('y', 45, 0, 0, 0), 'rescue flotation'),
  author('health', 'icon')(
    'Pharmacy bag',
    'the folded seal lifts',
    [
      panel(0, 0, 0, 2.98, 3.44, 1.42, [plus(1.49, 1.71, 0.99)]),
      panel(0, 3.44, 0, 3.01, 0.58, 1.47, [], 'accent'),
    ],
    [0, 0.31, 0],
    'medicine prescription'
  ),
];
