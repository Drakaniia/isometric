import {
  arch, author, block, cut, disc, dot, drum, grid, line, link, moving, panel,
  plus, rect, repeat, slots, spin, textLines, tickRing, tilt, tray,
} from './parts.js';
import type { Drawing } from './parts.js';

const stopwatch = author('time', 'icon')(
  'Stopwatch',
  'the second hand sweeps around the dial',
  [
    disc(0, 1.68, -0.34, 1.68, 0.68, 'detail', [
      dot(1.68, 1.68, 1.47, 'face'), tickRing(1.68, 1.68, 1.36, 40, 5, 0.22),
      dot(1.68, 1.04, 0.33, 'detail'), line([[1.68, 1.04], [1.82, 0.88]]),
    ]),
    drum(0, 3.35, 0, 0.15, 0.28), drum(0, 3.63, 0, 0.35, 0.23, 'accent'),
    tilt(drum(0, 3.33, 0, 0.19, 0.29), 'z', -44, 0, 1.68, 0),
    moving(link(-0.19, 1.48, 0.41, 0.81, 2.55, 0.12, 'accent')),
    disc(0, 1.68, 0.47, 0.19, 0.09, 'ink'),
  ],
  { r: { axis: 'z', deg: -360, pivot: [0, 1.68, 0] }, mode: 'loop' },
  'timer sports seconds'
);

const alarm = author('time')(
  'Alarm clock',
  'the twin bells rock',
  [
    disc(0, 2.07, -0.63, 1.83, 1.26, 'body', [
      dot(1.83, 1.83, 1.62, 'face'), tickRing(1.83, 1.83, 1.46, 12, 3, 0.29),
      line([[1.11, 1.36], [1.83, 1.83], [2.66, 1.08]], 2.5), dot(1.83, 1.83, 0.13),
    ]),
    arch(0, 3.81, -0.09, 0.55, 0.12, 0.18, 'detail'),
    ...[-1, 1].flatMap(s => [
      link(0.91 * s, 0.61, 0.38, 1.45 * s, -0.17, 0.27, 'detail'),
      link(1.07 * s, 3.51, 0, 1.34 * s, 3.94, 0.13, 'ink'),
      { ...tilt(drum(1.34 * s, 3.94, 0, 0.78, 0.56, 'accent', 0.33), 'z', -s * 28, 1.34 * s, 3.94, 0), group: s < 0 ? 'left' : 'right' },
    ]),
  ],
  [
    { group: 'left', r: { axis: 'z', deg: 15, pivot: [-1.34, 3.94, 0] } },
    { group: 'right', r: { axis: 'z', deg: -15, pivot: [1.34, 3.94, 0] } },
  ],
  'bedside wake morning'
);

const cassette = author('media', 'icon')(
  'Audio cassette',
  'the take-up spool turns',
  [
    panel(0, 0, 0, 4.7, 2.98, 0.53, [
      rect(0.28, 0.29, 4.14, 1.86, 'face', 0.18),
      rect(0.48, 0.53, 3.74, 0.27, 'accent'), rect(0.64, 1.04, 3.42, 0.84, 'ink', 0.42),
      rect(1.84, 1.27, 1.02, 0.38, 'detail'), slots(2.02, 1.34, 5, 0.16, 0.23),
      line([[0.66, 2.97], [0.89, 2.37], [3.81, 2.37], [4.04, 2.97]]),
      ...[1.31, 1.74, 2.96, 3.39].map(x => dot(x, 2.68, 0.095)),
    ], 'body', 0.19),
    ...[-1.19, 1.19].map(x => {
      const spool = disc(x, 1.52, 0.265, 0.36, 0.06, 'face', [
        tickRing(0.36, 0.36, 0.32, 6, 1, 0.13), dot(0.36, 0.36, 0.13),
      ]);
      return x > 0 ? moving(spool) : spool;
    }),
  ],
  spin('z', 1.19, 1.52, 0),
  'tape analog music'
);

const radio = author('media')(
  'Portable radio',
  'the tuner slides along the frequency scale',
  [
    panel(0, 0, 0, 5.18, 3.06, 1.51, [
      rect(0.31, 0.29, 4.56, 0.56, 'ink'), slots(0.53, 0.44, 21, 0.2, 0.21, 'v', 'face'),
      rect(0.33, 1.08, 2.79, 1.66, 'detail', 0.21), slots(0.59, 1.29, 7, 0.2, 2.27, 'h', true),
      ...[3.58, 4.02, 4.46].map(x => dot(x, 2.59, 0.12, 'detail')),
    ], 'body', 0.24),
    moving(block(-1.52, 2.21, 0.79, 0.12, 0.56, 0.07, 'accent')),
    disc(1.43, 1.36, 0.755, 0.57, 0.27, 'accent', [dot(0.57, 0.57, 0.4, 'face'), line([[0.57, 0.57], [0.76, 0.31]])]),
    ...[-1.48, 1.48].map(x => block(x, 3.06, 0, 0.19, 0.74, 0.35, 'detail')),
    panel(0, 3.8, 0, 3.32, 0.24, 0.39, [], 'ink'),
    tilt(drum(-2.1, 3.06, 0, 0.055, 2.39, 'detail'), 'z', 26, -2.1, 3.06, 0),
  ],
  [2.85, 0, 0],
  'speaker audio broadcast fm'
);

const flash = author('data', 'icon', 'lying')(
  'USB drive',
  'the connector extends',
  [
    tray(-0.36, 0, 0, 3.18, 1.77, [
      rect(0.25, 0.52, 0.44, 0.73, 'ink', 0.21), slots(1.89, 0.39, 5, 0.2, 0.99),
    ], 'accent', 0.64),
    moving(tray(1.91, 0.11, 0, 1.36, 1.27, [rect(0.61, 0.22, 0.36, 0.27, 'ink'), rect(0.61, 0.78, 0.36, 0.27, 'ink')], 'detail', 0.42)),
  ],
  { s: { k: [1.29, 1, 1], pivot: [1.23, 0, 0] } },
  'flash storage memory stick'
);

const ethernet = author('data')(
  'Network switch',
  'the patch connector slides into the port',
  [
    {
      ...block(0, 0, 0, 6.38, 1.34, 3.34, 'body', 0.13),
      decals: {
        top: [slots(0.41, 0.4, 16, 0.18, 1.16), rect(4.39, 1.92, 1.54, 0.94), ...textLines(4.58, 2.17, 1.08, [1, 0.58])],
        right: [slots(0.39, 0.24, 12, 0.22, 0.86)],
        front: Array.from({ length: 8 }, (_, i) => {
          const x = 0.25 + i * 0.75;
          return [rect(x, 0.47, 0.62, 0.58, 'ink'), rect(x + 0.16, 0.65, 0.3, 0.19, 'detail'), dot(x + 0.09, 0.27, 0.06)];
        }).flat(),
      },
    },
    moving(block(1.12, 0.3, 2.38, 0.58, 0.55, 0.97, 'accent', 0.07)),
    moving(block(1.12, 0.85, 2.48, 0.32, 0.09, 0.65, 'detail')),
    moving(disc(1.12, 0.57, 2.865, 0.16, 1.14, 'ink')),
  ],
  [0, 0, -0.225],
  'ethernet lan patch cable'
);

const calculator = author('interface', 'icon', 'lying')(
  'Calculator',
  'the equals key presses down',
  [
    tray(0, 0, 0, 3.47, 4.93, [
      rect(0.26, 0.27, 2.95, 0.98, 'ink'), ...textLines(1.32, 0.65, 1.54, [1], 0.2, 0.19, 'face'),
    ], 'body', 0.59),
    ...repeat(16, i => {
      const x = (i % 4 - 1.5) * 0.76, z = Math.floor(i / 4) * 0.8 - 0.49;
      return tray(x, 0.59, z, 0.62, 0.65, i === 15 ? [slots(0.14, 0.24, 2, 0.16, 0.34, 'h', true)] : [],
        i === 15 ? 'accent' : i % 4 === 3 ? 'detail' : 'face', 0.21);
    }),
  ],
  { s: { k: [1, 0.25, 1], pivot: [0, 0.59, 0] } },
  'math keypad finance'
);

const controller = author('interface', 'icon', 'lying')(
  'Game controller',
  'the action button presses down',
  [
    cut(0, 0, 0, [
      [-2.24, -0.98], [-1.83, -1.24], [1.83, -1.24], [2.24, -0.98],
      [2.72, 1.31], [2.53, 1.69], [1.98, 1.76], [1.05, 0.72],
      [-1.05, 0.72], [-1.98, 1.76], [-2.53, 1.69], [-2.72, 1.31],
    ], 0.69, 'body', 'y'),
    { ...drum(-1.43, 0.69, -0.24, 0.72, 0.09, 'detail'), decals: { top: [plus(0.72, 0.72, 0.51, 'ink')] } },
    ...repeat(4, i => {
      const a = i * Math.PI / 2;
      return drum(1.43 + Math.cos(a) * 0.44, 0.69, -0.24 + Math.sin(a) * 0.44, 0.23, 0.18, i === 0 ? 'accent' : 'detail');
    }),
    ...[-0.54, 0.54].map(x => drum(x, 0.69, 0.25, 0.33, 0.24, 'ink')),
    block(0, 0.69, -0.73, 0.87, 0.12, 0.21, 'detail', 0.08),
  ],
  { s: { k: [1, 0.25, 1], pivot: [0, 0.69, 0] } },
  'gaming console gamepad'
);

const signal = author('maps')(
  'Traffic light',
  'the active lens pulses',
  [
    tray(0, 0, 0, 2.5, 2.39, [dot(0.31, 0.31, 0.07), dot(2.19, 2.08, 0.07)]),
    drum(0, 0.18, 0, 0.46, 0.31, 'detail'), drum(0, 0.49, 0, 0.19, 1.74),
    panel(0, 2.23, 0, 1.81, 4.51, 0.91, [rect(0.13, 0.13, 1.55, 4.25, 'ink', 0.27)], 'body', 0.31),
    ...repeat(3, i => [
      disc(0, 3.15 + i * 1.33, 0.455, 0.49, 0.16, i === 2 ? 'accent' : 'detail'),
      arch(0, 3.15 + i * 1.33, 0.455, 0.63, 0.09, 0.38, 'face'),
    ]),
  ],
  [0, 0, 0.29],
  'street road intersection signal'
);

const pencils = author('files')(
  'Pencil cup',
  'the centre pencil rises from the cup',
  [
    { ...drum(0, 0, 0, 1.15, 2.08), decals: { top: [dot(1.15, 1.15, 1, 'ink')] } },
    ...repeat(3, i => {
      const x = (i - 1) * 0.63, h = [1.58, 2.26, 1.26][i];
      const role = i === 1 ? 'accent' : 'detail';
      return [
        drum(x, i === 1 ? 1.55 : 2.08, 0, 0.21, i === 1 ? h + 0.53 : h, role),
        drum(x, 2.08 + h, 0, 0.21, 0.49, 'face', 0.06),
        drum(x, 2.57 + h, 0, 0.06, 0.16, 'ink', 0),
      ].map(p => i === 1 ? moving(p) : tilt(p, 'z', (1 - i) * 14, x, 2.08, 0));
    }),
  ],
  [0, 0.52, 0],
  'stationery desk writing'
);

const busStop = author('maps')(
  'Bus stop',
  'the arrival board slides along the canopy',
  [
    tray(0, 0, 0, 7.28, 3.64, [slots(0.29, 2.97, 14, 0.5, 0.38)]),
    ...[-2.94, 1.45].map(x => block(x, 0.18, -1.32, 0.18, 3.68, 0.18, 'detail')),
    panel(-0.745, 0.36, -1.32, 4.21, 3.47, 0.11, [
      rect(2.71, 0.49, 1.13, 2.37), ...textLines(2.88, 0.75, 0.76, [1, 0.7, 0.85], 0.26),
      ...grid(2.87, 1.65, 2, 3, 0.34, 0.24, 0.11),
    ], 'glass'),
    tray(-0.745, 3.86, -0.16, 4.99, 2.98, [], 'body', 0.27),
    ...[-2.36, -0.6].map(x => block(x, 0.18, -0.54, 0.17, 0.72, 0.88, 'detail')),
    ...repeat(3, i => block(-1.48, 0.9, -0.91 + i * 0.36, 2.48, 0.17, 0.31)),
    drum(2.66, 0.18, 0, 0.11, 3.48, 'detail'),
    disc(2.66, 3.95, 0, 0.63, 0.19, 'accent', [rect(0.26, 0.32, 0.74, 0.51), dot(0.41, 0.92, 0.07), dot(0.85, 0.92, 0.07)]),
    moving(panel(-1.27, 3.13, 0.96, 2.93, 0.73, 0.17, [
      dot(0.34, 0.36, 0.14, 'accent'), ...textLines(0.69, 0.22, 1.91, [1, 0.67], 0.22, 0.09, 'face'),
    ], 'ink')),
  ],
  [0.91, 0, 0],
  'transit station shelter bench'
);

const thermometer = author('health', 'icon')(
  'Thermometer',
  'the temperature rises',
  [
    panel(0, 0.88, 0, 1.07, 3.86, 0.39, [
      rect(0.32, 0.32, 0.21, 3.54, 'detail'), slots(0.64, 0.44, 10, 0.33, 0.24, 'h', true),
    ], 'body', 0.52),
    { ...disc(0, 0.73, -0.23, 0.73, 0.46, 'body', [dot(0.73, 0.73, 0.48, 'accent')]), bias: 6 },
    panel(-0.11, 1.09, 0.27, 0.21, 1.93, 0.08, [], 'accent'),
  ],
  { s: { k: [1, 1.59, 1], pivot: [0, 1.09, 0] } },
  'fever temperature medical'
);

export const additions: Drawing[] = [
  stopwatch, alarm, cassette, radio, flash, ethernet, calculator, controller, signal, pencils, busStop, thermometer,
].map(d => ({ ...d, createdAt: '2027-01-01' }));
