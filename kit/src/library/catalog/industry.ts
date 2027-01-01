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
  link,
  dot,
  rect,
  plus,
  grid,
  slots,
  gearProfile,
} from './parts.js';
import type { Role } from './parts.js';

const scene = author('industry'),
  icon = author('industry', 'icon');
export function bottle(x: number, y: number, z: number) {
  return [
    drum(x, y, z, 0.43, 1.42),
    drum(x, y + 1.42, z, 0.43, 0.41, 'body', 0.18),
    drum(x, y + 1.83, z, 0.18, 0.57),
    drum(x, y + 2.4, z, 0.23, 0.18, 'accent'),
  ];
}
export const solar = (y: number) =>
  tilt(
    tray(0, y, 0, 5.13, 3.13, grid(0.16, 0.16, 6, 4, 0.73, 0.64, 0.08, { fill: 'detail' }), 'accent'),
    'x',
    25,
    0,
    y,
    0
  );
const roof = repeat(3, (i) =>
  cut(
    i * 1.56 - 2.34,
    1.87,
    -1.6,
    [
      [0, 0],
      [1.56, 0.94],
      [1.56, 0],
    ],
    3.2,
    'face'
  )
);
const gear = (x: number, z: number, r: number, role: Role) =>
  cut(x, 0.6, z, gearProfile(10, r, r * 0.74), 0.37, role, 'y');
const cells = repeat(3, (i) =>
  tilt(drum(i - 1, 0.73, -1.53, 0.4, 3.06, i === 2 ? 'accent' : 'face'), 'x', 90, i - 1, 0.73, -1.53)
);
const caseBody = box(0, 0, 0, 3.8, 0.84, 2.71, 'body', 0.1);
const lights = repeat(3, (i) =>
  drum(0, 0.97 + i * 0.79, 0, 0.72, 0.76, i === 2 ? 'accent' : i ? 'detail' : 'body')
);
export const industry = [
  scene(
    'Conveyor belt',
    'the bottles travel along the belt',
    [
      tray(0, 1, 0, 7, 1.51, [slots(0.24, 0.19, 22, 0.3, 1.12)]),
      ...[-2.82, 2.82].map((x) => box(x, 0, 0, 0.21, 1, 1.43)),
      ...repeat(4, (i) => bottle(i * 1.39 - 2.64, 1.18, 0).map(moving)),
    ],
    [1.1, 0, 0],
    'production'
  ),
  scene(
    'Filling machine',
    'the filling head descends',
    [
      drum(0, 0, 0, 2.21, 0.62),
      ...repeat(6, (i) => bottle(Math.sin(i * 1.047) * 1.55, 0.62, Math.cos(i * 1.047) * 1.55)),
      moving(drum(0, 3.89, 0, 2.11, 0.55, 'accent')),
      drum(0, 0.62, 0, 0.37, 3.27, 'detail'),
    ],
    [0, -0.68, 0],
    'bottles'
  ),
  scene(
    'Robot joint',
    'the output gear turns',
    [
      disc(0, 0, 0, 1.47, 1.82),
      disc(0, 0, 1.82, 1.22, 0.25, 'detail'),
      cut(0, 0, 2.07, gearProfile(9, 1, 0.76), 0.42, 'accent'),
      disc(0, 0, 2.49, 0.31, 0.82),
    ],
    spin('z', 0, 0, 0),
    'servo'
  ),
  scene(
    'Parts case',
    'the lid opens',
    [
      caseBody,
      ...repeat(6, (i) =>
        drum((i % 3) * 1.21 - 1.21, 0.84, i < 3 ? 0.63 : -0.63, i % 2 ? 0.32 : 0.45, 0.22, 'detail')
      ),
      panel(0, 0.85, -1.27, 3.8, 2.66, 0.22, [rect(0.27, 0.23, 3.26, 2.2)], 'accent'),
    ],
    turn('x', -35, 0, 0.85, -1.27),
    'screws'
  ),
  scene(
    'Factory',
    'the chimney releases a puff',
    [
      {
          ...box(0, 0, 0, 4.68, 1.87, 3.2),
          decals: {
            front: [...grid(0.32, 0.38, 5, 1, 0.68, 0.66, 0.16, { stroke: true }), slots(0.31, 1.34, 2, 0.17, 4.06, 'h')],
            right: [rect(0.48, 0.4, 2.24, 1.47, 'detail'), slots(0.63, 0.61, 5, 0.23, 1.94, 'h')],
          },
        },
      ...roof,
      drum(1.87, 2.5, -1, 0.28, 1.7, 'detail'),
      moving(orb(1.87, 4.66, -1, 0.31, 'accent')),
    ],
    [0.47, 0.68, 0],
    'manufacturing'
  ),
  scene(
    'Solar panel',
    'the collector follows the sun',
    [
      ...[-1.75, 1.75].flatMap((x) => [box(x, 0, 0, 0.24, 0.18, 2.47), box(x, 0.18, 0, 0.16, 1.12, 0.16)]),
      solar(1.3),
    ],
    turn('x', -23, 0, 1.3, 0),
    'energy photovoltaic'
  ),
  scene(
    'Power pylon',
    'the insulators sway',
    [
      ...[-1, 1].flatMap((s) => [
        link(s * 1.31, 0, 0, s * 0.38, 5.36, 0.16),
        ...repeat(4, (i) =>
          link(s * (1.3 - i * 0.22), i * 1.26, 0, -s * (1.07 - i * 0.22), (i + 1) * 1.26, 0.09, 'detail')
        ),
        drum(s * 2.27, 3.04, 0, 0.14, 0.81, 'accent'),
      ]),
      box(0, 3.85, 0, 5, 0.2, 0.26),
      box(0, 5.22, 0, 3.67, 0.18, 0.23),
    ],
    turn('x', 29, 0, 3.85, 0),
    'electricity'
  ),
  scene(
    'Battery pair',
    'one battery slides out',
    [-1, 1].flatMap((x, i) =>
      [
        panel(x, 0, 0, 1.61, 3.03, 0.86, [plus(0.8, 0.63, 0.34), rect(0.54, 1.38, 0.52, 1.24, 'detail')]),
        box(x, 3.03, 0, 0.56, 0.22, 0.45, 'accent'),
      ].map((p) => (i ? moving(p) : p))
    ),
    [0, 0.48, 0.38],
    'power'
  ),
  scene(
    'Garage wall',
    'the charger swings out',
    [
      panel(0, 0, -0.42, 5.4, 3.5, 0.36, [rect(0.31, 0.4, 3.37, 3), slots(0.6, 0.85, 6, 0.37, 2.84, 'h')]),
      panel(1.71, 0.81, 0.04, 1.15, 2.02, 0.56, [plus(0.57, 0.56, 0.36)], 'accent'),
    ],
    turn('y', -27, 1.14, 1, 0),
    'ev car'
  ),
  scene(
    'Solar home',
    'the solar array tilts',
    [
      panel(0, 0, 0, 4.68, 2.33, 3, [rect(0.47, 0.64, 1.36, 1.09), rect(2.87, 0.4, 1.21, 1.93)]),
      cut(
        -2.34,
        2.33,
        0,
        [
          [-1.55, 0],
          [-1.55, 1.45],
          [1.55, 0],
        ],
        4.68,
        'body',
        'x'
      ),
      solar(3.15),
    ],
    turn('x', -16, 0, 3.15, 1.52),
    'solar house'
  ),
  scene(
    '3D printer',
    'the print head traverses the bed',
    [
      tray(0, 0, 0, 4, 3.17, [rect(0.41, 0.33, 3.18, 2.51)], 'body', 0.51),
      ...[-1.79, 1.79].map((x) => box(x, 0.51, 0, 0.19, 3.66, 0.28, 'ink')),
      box(0, 4.17, 0, 3.82, 0.22, 0.33),
      box(0, 2.38, 0, 3.53, 0.14, 0.16),
      box(-0.94, 1.87, 0.28, 0.76, 0.84, 0.48, 'accent'),
      moving(drum(-0.94, 1.51, 0.28, 0.09, 0.36, 'detail', 0.22)),
      box(0, 0.51, 0, 2.58, 0.91, 1.4, 'face'),
    ],
    [1.88, 0, 0],
    'additive filament'
  ),
  scene(
    'Wrench',
    'the spanner turns the bolt',
    [
      tray(0, 0, 0, 6, 3),
      drum(-1.76, 0.18, 0, 0.56, 0.59, 'detail'),
      ...[
        arch(-1.76, 0, 0.77, 1, 0.36, 0.32, 'accent', -133, 133),
        link(-0.98, 0, 0.93, 2.04, 0, 0.38, 'accent'),
        arch(2.43, 0, 0.77, 0.53, 0.23, 0.32, 'accent', 0, 359),
      ].map((p) => tilt(p, 'x', -90, 0, 0, 0)),
    ],
    turn('y', 29, -1.76, 0.77, 0),
    'tool bolt'
  ),
  scene(
    'AA charger',
    'a charged cell pops out',
    [
      tray(0, 0, 0, 3.72, 3.67, [], 'body', 0.32),
      ...cells,
      ...[-1.68, 1.68].map((z) => box(0, 0.32, z, 3.71, 0.89, 0.27)),
    ],
    [0, 0.67, 0],
    'battery'
  ),
  scene(
    'Automation',
    'the drive gear rotates',
    [
      tray(0, 0, 0, 4.6, 2.76, [], 'body', 0.6),
      gear(-0.8, 0, 1.27, 'accent'),
      gear(1.2, 0, 0.89, 'detail'),
      drum(-0.8, 0.97, 0, 0.33, 0.1),
    ],
    spin('y', -0.8, 0, 0),
    'gear machine'
  ),
  scene(
    'Oil pumpjack',
    'the walking beam rocks',
    [
      tray(0, 0, 0, 6.32, 2.63),
      ...[-1.27, 1.27].map((x) => link(x, 0.18, 0, 0, 3.34, 0.23)),
      box(0, 3.34, 0, 5.55, 0.29, 0.44, 'accent'),
      box(2.78, 2.68, 0, 0.46, 1.35, 0.66, 'accent'),
      disc(-2.06, 1.32, 0, 0.94, 0.47, 'detail'),
      link(-2.06, 1.32, 0, -2.43, 3.34, 0.11),
    ],
    turn('z', -16, 0, 3.34, 0),
    'petroleum'
  ),
  icon('Bottle', 'the cap pops off', bottle(0, 0, 0), [0, 0.44, 0], 'glass drink'),
  icon(
    'Bottle crate',
    'one bottle lifts',
    [
      ...repeat(6, (i) =>
        bottle((i % 3) * 1.03 - 1.03, 0.1, i < 3 ? -0.55 : 0.55).map((p) => (i === 2 ? moving(p) : p))
      ),
      ...[-1.17, 1.17].map((z) => box(0, 0, z, 3.6, 1.56, 0.18)),
      ...[-1.71, 1.71].map((x) => box(x, 0, 0, 0.18, 1.56, 2.18)),
    ],
    [0, 0.79, 0],
    'packing'
  ),
  icon(
    'Transformer',
    'the insulators rise',
    [
      box(0, 0, 0, 3.31, 2.19, 1.94, 'body', 0.13),
      ...repeat(5, (i) => box(0.61 * i - 1.22, 0, 1.14, 0.18, 1.82, 0.34, 'detail')),
      ...repeat(3, (i) => drum(i - 1, 2.19, 0, 0.32, 0.68, 'accent', 0.2)),
    ],
    [0, 0.22, 0],
    'power'
  ),
  icon(
    'Chiller',
    'the fan spins',
    [
      panel(0, 0, 0, 4.21, 1.57, 2.31, [slots(0.24, 0.19, 14, 0.27, 1.19)]),
      ...[-1, 1].map((x) => drum(x, 1.57, 0, 0.86, 0.22, 'ink')),
      ...[-1, 1].map((x) => cut(x, 1.79, 0, gearProfile(5, 0.78, 0.29), 0.1, x < 0 ? 'accent' : 'detail', 'y')),
    ],
    spin('y', -1, 0, 0),
    'cooling'
  ),
  icon(
    'Stack light',
    'the warning beacon lifts',
    [drum(0, 0, 0, 0.83, 0.3), drum(0, 0.3, 0, 0.2, 0.67), ...lights],
    [0, 0.23, 0],
    'signal'
  ),
  icon(
    'Electric motor',
    'the shaft spins',
    [
      tray(0, 0, 0, 2.75, 2.4),
      disc(0, 1.53, -1.46, 1.34, 2.92),
      disc(0, 1.53, 1.46, 1.07, 0.28, 'detail'),
      disc(0, 1.53, 1.74, 0.4, 1.15, 'accent', [dot(0.61, 0.41, 0.08)]),
      box(0, 2.82, 0, 1.31, 0.51, 0.84),
    ],
    spin('z', 0, 1.53, 0),
    'engine'
  ),
  icon(
    'Toolbox',
    'the upper tray lifts',
    [
      caseBody,
      box(0, 0.84, 0, 3.8, 0.81, 2.71, 'accent', 0.24),
      moving(arch(0, 1.65, 0, 0.69, 0.16, 0.27)),
      panel(0, 0.58, 1.41, 0.58, 0.61, 0.18, [], 'detail'),
    ].map((p, i) => (i === 1 ? moving(p) : p)),
    [0, 0.43, 0],
    'tools'
  ),
  icon(
    'Test tubes',
    'a test tube rises',
    [
      tray(0, 0, 0, 3.35, 1.23, [], 'face', 0.68),
      ...repeat(3, (i) => drum(i - 1, 0.68, 0, 0.42, 2.14, i === 1 ? 'accent' : 'body')),
    ],
    [0, 0.52, 0],
    'lab'
  ),
  icon(
    'Drums',
    'the front drum turns',
    repeat(3, (i) => {
      const x = i === 2 ? 0 : 2 * i - 1,
        z = i === 2 ? 2 : 0;
      return [
        drum(x, 0, z, 0.94, 2.49),
        ...repeat(2, (j) => drum(x, 0.63 + j, z, 0.98, 0.15, 'detail')),
        drum(x + 0.5, 2.49, z, 0.14, 0.12, 'accent'),
      ].map((p) => (i === 2 ? moving(p) : p));
    }),
    turn('y', 99, 0, 0, 2),
    'oil barrel'
  ),
  icon(
    'Battery container',
    'the pack slides out',
    [
      panel(0, 0, 0, 4, 1.78, 1.89, [rect(0.33, 0.38, 3.28, 1, 'ink')]),
      panel(0, 0.51, 1.03, 2.83, 0.7, 0.21, [], 'accent'),
    ],
    [0, 0, 0.55],
    'storage'
  ),
  icon(
    'Gearbox',
    'the centre gear spins',
    [
      drum(0, 0, 0, 1.87, 0.6),
      gear(0, 0, 0.83, 'accent'),
      ...repeat(3, (i) => gear(1.23 * Math.cos(i * 2.094), 1.23 * Math.sin(i * 2.094), 0.5, 'detail')),
    ],
    spin('y', 0, 0, 0),
    'gears'
  ),
];
