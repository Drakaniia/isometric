import {
  author,
  block as box,
  panel,
  tray,
  drum,
  disc,
  cut,
  arc,
  arch,
  tilt,
  moving,
  repeat,
  turn,
  spin,
  link,
  dot,
  rect,
  poly,
  slots,
} from './parts.js';
import type { Role } from './parts.js';

const scene = author('media'),
  icon = author('media', 'icon');
const reel = (x: number, y: number) =>
  disc(x, y, 0, 1.06, 0.46, 'accent', [
    dot(1.06, 1.06, 0.16),
    ...arc(1.06, 1.06, 0.65, 0, 288, 4).map(([u, v]) => dot(u, v, 0.24, 'face')),
  ]);
const reels = [reel(-1.13, 3.22), reel(1.13, 3.22)];
const lens = (x: number, y: number) => tilt(drum(x, y, 0, 0.62, 1.12, 'detail', 0.91), 'z', -90, x, y, 0);
const slate = (y: number, role: Role) =>
  panel(
    0,
    y,
    0,
    4.57,
    0.56,
    0.44,
    Array.from({ length: 6 }, (_, i) =>
      poly(
        [
          [i * 0.72, 0.54],
          [i * 0.72 + 0.26, 0.02],
          [i * 0.72 + 0.63, 0.02],
          [i * 0.72 + 0.37, 0.54],
        ],
        'ink'
      )
    ),
    role
  );
const record = [
  drum(-0.49, 0.83, 0, 1.83, 0.16, 'ink'),
  drum(-0.49, 0.99, 0, 1.42, 0.08, 'detail'),
  drum(-0.49, 1.07, 0, 0.65, 0.1, 'accent'),
  drum(-0.33, 1.17, 0.26, 0.12, 0.04, 'face'),
];
const dice = (y: number, role: Role) =>
  panel(0, y, 0, 3, 1.42, 3, [dot(0.61, 0.43, 0.18), dot(1.5, 0.71, 0.18), dot(2.39, 0.99, 0.18)], role, 0.19);
export const media = [
  scene(
    'Clapperboard',
    'the striped arm snaps open',
    [
      panel(0, 0, 0, 4.48, 2.6, 0.41, [
        slots(0.26, 0.42, 3, 0.83, 3.96, 'h', true),
        slots(1.43, 1.26, 2, 1.53, 0.84),
      ]),
      slate(2.6, 'face'),
      slate(3.16, 'accent'),
    ],
    turn('z', 24, -2.21, 3.16, 0),
    'movie slate'
  ),
  author('media', 'scene', 'lying')(
    'Record player',
    'the record spins',
    [
      tray(0, 0, 0, 5.53, 4.56, [dot(4.94, 3.98, 0.21), dot(4.31, 3.98, 0.16, 'accent')], 'body', 0.83),
      ...record.map(moving),
      drum(2.17, 0.83, -1.37, 0.31, 0.61),
      tilt(box(1.73, 1.44, -0.09, 0.17, 0.14, 2.81, 'face'), 'y', -18, 1.73, 1.44, -0.09),
      box(1.22, 1.3, 1.28, 0.36, 0.29, 0.62, 'accent'),
    ],
    spin('y', -0.49, 0, 0),
    'music vinyl turntable'
  ),
  scene(
    'Headphones',
    'the ear cups lift',
    [
      arch(0, 1.23, -0.3, 2.22, 0.29, 0.6),
      ...[-1.96, 1.96].flatMap((x) => [disc(x, 1, -0.51, 0.98, 1.02, 'accent', [dot(0.98, 0.98, 0.72, 'face')])]),
    ],
    [0, 0.38, 0],
    'audio music'
  ),
  scene(
    'VR set',
    'the visor tilts up',
    [
      drum(0, 1, 0, 1.88, 0.43, 'detail'),
      arch(0, 1.21, -0.19, 1.66, 0.21, 0.38),
      moving(panel(0, 0.21, 1.66, 4.47, 1.94, 1.01, [rect(0.32, 0.29, 3.82, 1.31, 'ink', 0.52)], 'accent', 0.59)),
    ],
    turn('x', -29, 0, 2.15, 1.19),
    'virtual reality headset'
  ),
  scene(
    'Film camera',
    'the take-up reel winds',
    [
      panel(0, 0, 0, 4.32, 2.16, 1.79, [rect(0.52, 0.49, 1.96, 1.16)]),
      lens(2.16, 1.08),
      reels[0],
      moving(reels[1]),
      ...[-1.69, 1.69].map((x) => link(0, 0, 0, x, -2.67, 0.19)),
      box(0, -2.66, 0, 0.24, 2.66, 0.23),
    ],
    spin('z', 1.13, 3.22, 0),
    'movie cinema tripod'
  ),
  scene(
    'Film projector',
    'the lens extends',
    [
      panel(0, 0, 0, 4.35, 2.16, 2.18, [slots(0.38, 0.39, 7, 0.21, 1.36), dot(3.58, 1.41, 0.32)]),
      ...reels,
      moving(lens(2.18, 1.09)),
    ],
    [0.66, 0, 0],
    'cinema'
  ),
  scene(
    'Camera lens',
    'the focus ring extends',
    [
      drum(0, 0, 0, 1.44, 0.36),
      drum(0, 0.36, 0, 1.68, 0.69, 'detail'),
        drum(0, 1.05, 0, 1.72, 0.18, 'ink'),
        drum(0, 1.23, 0, 1.68, 0.97, 'detail'),
      drum(0, 2.2, 0, 1.84, 0.47, 'accent'),
      drum(0, 2.67, 0, 1.61, 0.19, 'ink'),
      { ...drum(0, 2.86, 0, 1.17, 0.08, 'glass'), decals: { top: [dot(1.17, 1.17, 0.83), dot(0.86, 0.83, 0.17, 'face')] } },
    ].map((p, i) => (i >= 4 ? moving(p) : p)),
    [0, 0.57, 0],
    'photography zoom'
  ),
  scene(
    'Random generator',
    'the top die spins',
    [
      dice(0, 'body'),
      dice(1.43, 'detail'),
      moving(dice(2.86, 'accent')),
      moving(tray(0, 4.28, 0, 2.91, 2.91, [dot(1.45, 1.45, 0.34)])),
    ],
    turn('y', 90, 0, 0, 0),
    'dice shuffle'
  ),
  icon(
    'Play',
    'the play button presses in',
    [
      disc(0, 2, 0, 2, 0.73),
      cut(
        0,
        2,
        0.73,
        [
          [-0.68, -1.14],
          [1.17, 0],
          [-0.68, 1.14],
        ],
        0.39,
        'accent'
      ),
    ],
    [0, 0, -0.27],
    'video'
  ),
  icon(
    'Image',
    'the sun rises',
    [
      panel(0, 0, 0, 4.19, 3.19, 0.49, [
        poly(
          [
            [0.17, 2.97],
            [1.61, 1.19],
            [2.51, 2.21],
            [3.07, 1.74],
            [4, 2.97],
          ],
          'detail'
        ),
      ]),
      disc(-1.17, 2.26, 0.25, 0.49, 0.11, 'accent'),
    ],
    [0, 0.35, 0],
    'photo landscape'
  ),
  icon(
    'Camera',
    'the shutter clicks',
    [
      panel(0, 0, 0, 3.89, 2.69, 1.39, [rect(0.23, 0.25, 0.69, 0.31, 'detail'), rect(2.89, 0.25, 0.69, 0.41, 'ink'), slots(0.26, 1.08, 4, 0.13, 1.22)]),
      disc(0, 1.34, 0.7, 0.88, 0.36, 'detail', [dot(0.88, 0.88, 0.72, 'face'), dot(0.88, 0.88, 0.56, 'ink'), dot(0.71, 0.69, 0.14, 'face')]),
      box(-0.96, 2.69, 0, 0.91, 0.29, 0.77, 'accent'),
    ],
    [0, -0.22, 0],
    'photo'
  ),
  icon(
    'Sound',
    'the sound waves travel outward',
    [
      cut(
        0,
        0,
        0,
        [
          [-1.51, 0],
          [0, 0.92],
          [1.24, 0.92],
          [1.24, 2.08],
          [0, 2.08],
          [-1.51, 3],
        ],
        0.74
      ),
      ...repeat(2, (i) => arch(-1.49, 1.51, 0, 0.81 + i * 0.66, 0.17, 0.33, 'accent', 115, 245)),
    ],
    [-0.52, 0, 0],
    'volume speaker'
  ),
];
