import {
  author,
  block as box,
  panel,
  tray,
  drum,
  disc,
  cut,
  arch,
  tilt,
  moving,
  repeat,
  turn,
  dot,
  rect,
  line,
  grid,
  slots,
  tickRing,
} from './parts.js';
import type { Role } from './parts.js';

const scene = author('time'),
  icon = author('time', 'icon');
const binder = (x: number) => arch(x, 3.53, -0.14, 0.37, 0.14, 0.28, 'accent', 0, 180);
const chair = (x: number, role: Role) => [
  panel(x, 0.84, -0.59, 1.26, 1.74, 0.34, [], role, 0.29),
  box(x, 0.63, 0.28, 1.28, 0.33, 1.41, role, 0.12),
  box(x, 0, 0.21, 0.31, 0.63, 0.83, 'detail'),
];
export const timeDrawings = [
  scene(
    'Desk calendar',
    'the date page flips up',
    [
      tray(0, 0, 0, 5.06, 3.81),
      ...[-1, 1].map((k) =>
        tilt(
          panel(
            0,
            0.18,
            k * 1.3,
            4.46,
            3.59,
            0.14,
            k === 1 ? grid(0.21, 0.56, 7, 5, 0.49, 0.45, 0.1, { fill: 'face', stroke: true }) : [],
            k === 1 ? 'accent' : 'body'
          ),
          'x',
          -k * 21,
          0,
          0.18,
          k * 1.3
        )
      ),
      ...[-1.57, -0.52, 0.52, 1.57].map(binder),
    ].map((p, i) => i === 2 ? moving(p) : p),
    turn('x', -26, 0, 3.53, 0),
    'date schedule'
  ),
  scene(
    'Tent',
    'the flap opens',
    [
      tray(0, 0, 0, 5.67, 5.4),
      cut(
        0,
        0.18,
        -2.24,
        [
          [-2.16, 0],
          [0, 3.49],
          [2.16, 0],
        ],
        4.48
      ),
      cut(
        0,
        0.18,
        2.24,
        [
          [-1.41, 0],
          [0, 2.5],
          [1.41, 0],
        ],
        0.03,
        'ink'
      ),
      cut(
        0,
        0.18,
        2.28,
        [
          [-1.41, 0],
          [0, 2.5],
          [1.41, 0],
        ],
        0.08,
        'accent'
      ),
    ],
    turn('x', -31, 0, 2.68, 2.28),
    'camping'
  ),
  scene(
    'Seat picker',
    'the chosen seat rises',
    repeat(5, (i) => chair(i * 1.42 - 2.84, i === 2 ? 'accent' : 'body').map((p) => (i === 2 ? moving(p) : p))),
    [0, 0.67, 0],
    'booking reservation'
  ),
  scene(
    'Booking',
    'the confirmed ticket slides out',
    [
      tray(0, 0, 0, 6.15, 1.77, grid(0.23, 0.22, 5, 1, 1.04, 1.31, 0.12)),
      ...repeat(3, (i) =>
        panel(
          0,
          0.59 + i * 0.97,
          -0.83,
          3.21,
          0.74,
          0.3,
          [dot(0.51, 0.37, 0.17), rect(0.94, 0.27, 1.78, 0.19)],
          i === 0 ? 'accent' : 'face',
          0.34
        )
      ),
    ],
    [0, 0, 0.83],
    'ticket reserve'
  ),
  scene(
    'Holiday',
    'the parasol opens higher',
    [
      tray(0, 0, 0, 7.91, 4.29),
      drum(-1.97, 0.18, 0, 0.09, 3.94),
      drum(-1.97, 3.66, 0, 1.91, 0.94, 'accent', 0.06),
      tray(1.91, 0.73, 0, 3.21, 1.57),
      tilt(tray(-0.02, 0.73, 0, 1.42, 1.57, [slots(0.16, 0.13, 5, 0.27, 1.31)]), 'z', -54, 0.69, 0.73, 0),
      ...[-1, 1].map((k) => box(1.91 + k, 0.18, 0, 0.18, 0.55, 1.46)),
    ],
    [0, 0.38, 0],
    'beach vacation'
  ),
  scene(
    'Suitcase',
    'the handle extends',
    [
      panel(0, 0.37, 0, 2.87, 3.67, 1.56, [slots(0.48, 0.39, 4, 0.63, 2.89, 'v', true)], 'body', 0.32),
      ...[-0.84, 0.84].map((x) => disc(x, 0.28, 0.27, 0.28, 0.29, 'ink')),
      ...[-0.69, 0.69].map((x) => moving(box(x, 4.04, 0, 0.14, 0.88, 0.16, 'accent'))),
      { ...box(0, 4.92, 0, 1.68, 0.21, 0.34, 'accent'), group: 'grip' },
    ],
    [
      { group: 'action', s: { k: [1, 1.65, 1], pivot: [0, 4.04, 0] } },
      { group: 'grip', t: [0, 0.572, 0] },
    ],
    'travel luggage'
  ),
  icon(
    'Calendar',
    'the rings lift',
    [
      panel(0, 0, 0, 4.12, 3.53, 0.47, [
        rect(0.04, 0.06, 4.04, 0.79, 'accent'),
        line(
          [
            [1.47, 1.49],
            [2.63, 1.49],
            [1.76, 2.91],
          ],
          2.61
        ),
      ]),
      moving(binder(-1.21)),
      moving(binder(1.21)),
    ],
    [0, 0.23, 0],
    'date'
  ),
  icon(
    'Clock',
    'the minute hand sweeps',
    [
      disc(0, 1.93, -0.41, 1.93, 0.81, 'body', [
        tickRing(1.93, 1.93, 1.73, 12, 3, 0.22),
        line(
          [
            [1.93, 1.93],
            [2.71, 2.48],
          ],
          2.5
        ),
      ]),
      box(0, 1.93, 0.53, 0.16, 1.34, 0.19, 'accent'),
      disc(0, 1.93, 0.64, 0.19, 0.13, 'ink'),
    ],
    { r: { axis: 'z', deg: -360, pivot: [0, 1.93, 0.53] }, mode: 'loop' },
    'time'
  ),
];
