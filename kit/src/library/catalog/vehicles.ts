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
  spin,
  link,
  dot,
  rect,
  line,
  poly,
  plus,
  grid,
  slots,
  textLines,
  tickRing,
} from './parts.js';
import type { Decal, Role } from './parts.js';

export const tire = (x: number, z: number, r = 0.47) =>
  disc(x, r, z, r, 0.28, 'ink', [dot(r, r, r * 0.58, 'face'), dot(r, r, r * 0.19, 'detail')]);
export const axle = (x: number, r = 0.47) => [tire(x, -1.28, r), tire(x, 1, r)];
export function chassis(length: number) {
  return [
    box(0, 0.59, 0, length, 0.39, 2, 'detail', 0.08),
    ...axle(1.04 - length / 2),
    ...axle(length / 2 - 1.04),
  ];
}
export const cab = (x: number, role: Role = 'body') => [
  panel(x, 0.98, 0, 1.84, 1.82, 2.03, [rect(0.2, 0.15, 1.42, 0.86, 'ink'), rect(0.31, 1.19, 0.38, 0.1)], role),
  box(x + 0.93, 1.77, 0, 0.09, 0.86, 1.78, 'ink'),
  box(x + 0.98, 1.02, 0, 0.2, 0.4, 1.89, 'face'),
  ...[-0.73, 0.73].map((z) => box(x + 1.1, 1.17, z, 0.09, 0.19, 0.29, 'accent')),
];
export function truck(length = 6, role: Role = 'body') {
  return [...chassis(length), ...cab(length / 2 - 0.94, role)];
}
export const freight = (length: number) => box(-1, 0.98, 0, length - 2, 2.28, 2.22, 'body', 0.09);
export const kiosk = (x: number) => [
  panel(x, 0.98, 0, 4, 2.74, 2.28, [rect(0.33, 0.43, 3.34, 1.44, 'ink'), ...repeatSigns()]),
  box(x, 1.76, 1.34, 3.51, 0.11, 0.41, 'face'),
  moving(box(x, 3.31, 1.7, 3.65, 0.15, 1.18, 'accent')),
];
function repeatSigns(): Decal[] {
  return [dot(0.51, 2.27, 0.14, 'accent'), rect(0.91, 2.13, 1.9, 0.27)];
}
export const van = author('commerce')(
  'Truck',
  'the truck drives forward',
  [...truck(6, 'accent'), freight(6)].map(moving),
  [1.24, 0, 0],
  'delivery cargo'
);
export const food = author('commerce')(
  'Food truck',
  'the serving hatch swings up',
  [...truck(6), ...kiosk(-1)],
  turn('x', -31, -1, 3.31, 1.11),
  'mobile restaurant'
);
export const ambulance = author('health')(
  'Ambulance',
  'the ambulance pulls away',
  [
    ...truck(6),
    panel(-1, 0.98, 0, 4, 2.28, 2.27, [plus(2, 1.07, 0.75), rect(0.18, 1.97, 3.64, 0.16, 'accent')]),
    box(2.04, 2.8, 0, 0.52, 0.23, 1.6, 'accent', 0.12),
  ].map(moving),
  [1.27, 0, 0],
  'emergency hospital'
);
export function pallet(y: number) {
  return [
    ...repeat(3, (i) => box(i - 1, y, 0, 0.44, 0.5, 2.7, 'detail')),
    ...repeat(4, (i) => box(0, y + 0.5, i * 0.72 - 1.08, 2.87, 0.21, 0.58)),
  ];
}
const scene = author('logistics'),
  icon = author('logistics', 'icon');
const cargo = repeat(4, (i) =>
  box((i % 2) * 1.23 - 0.615, 0.71, i < 2 ? -0.62 : 0.62, 1.18, 1.58, 1.18, i === 3 ? 'accent' : 'body', 0.06)
);
const mast = [
  ...[-0.76, 0.76].map((z) => box(1.72, 0.27, z, 0.21, 3.49, 0.19, 'detail')),
  ...[-0.66, 0.66].map((z) => moving(box(2.86, 0.19, z, 2.18, 0.15, 0.2, 'accent'))),
];
export const lift = [
  ...chassis(3.38),
  box(-1, 0.98, 0, 1.36, 1.14, 2, 'accent', 0.12),
  ...[-0.87, 0.87].flatMap((z) => [-0.38, 1.16].map((x) => box(x, 0.98, z, 0.12, 2.14, 0.12, 'ink'))),
  tray(0.39, 3.12, 0, 2.23, 2.08),
  ...mast,
];
const roads = [
  tray(0, 0, 0, 6.24, 3.85, [
    line(
      [
        [0.5, 0.82],
        [2.32, 0.82],
        [2.32, 2.95],
        [5.23, 2.95],
      ],
      1.7
    ),
  ]),
];
export function pin(x: number, z: number, role: Role = 'accent', y = 0.18) {
  return [
    drum(x, y, z, 0.02, 0.8, role, 0.5),
    orb(x, y + 0.94, z, 0.44, role),
    disc(x, y + 0.92, z + 0.46, 0.18, 0.08, 'face'),
  ];
}
const charging = [
  panel(0, 0, 0, 2.18, 3.17, 1, [
    rect(0.23, 0.34, 1.71, 0.81, 'ink'),
    poly([
      [1.26, 1.42],
      [0.67, 2.23],
      [1, 2.23],
      [0.87, 2.78],
      [1.5, 1.96],
      [1.15, 1.96],
    ]),
  ]),
  arch(1.46, 1.27, 0, 0.81, 0.13, 0.19, 'ink', 180, 360),
  box(2.23, 1.27, 0.08, 0.24, 0.81, 0.29, 'accent'),
];
const route = [...roads, ...pin(-2.56, -1.1, 'body'), ...pin(2.11, 1.02)];
const compass = [
  { ...drum(0, 0, 0, 2, 0.51), decals: { top: [tickRing(2, 2, 1.81, 40, 5, 0.24), dot(2, 2, 0.19, 'ink')] } },
];
const windowRow = grid(0.28, 0.24, 7, 1, 0.78, 0.76, 0.14, { fill: 'ink' });
export const logistics = [
  scene(
    'Semi truck',
    'the tractor pulls its trailer',
    [...truck(9, 'accent'), freight(9), ...axle(-2.04), ...axle(2.03)].map(moving),
    [1.65, 0, 0],
    'lorry transport'
  ),
  scene(
    'Forklift',
    'the forks lift the parcel',
    [...lift, moving(box(2.88, 0.34, 0, 1.64, 1.41, 1.83, 'body', 0.06))],
    [0, 1.65, 0],
    'pallet'
  ),
  scene(
    'Airplane',
    'the plane banks to turn',
    [
      tilt(drum(-3, 0, 0, 0.55, 6), 'z', -90, -3, 0, 0),
      tilt(drum(3, 0, 0, 0.55, 1.17, 'body', 0.05), 'z', -90, 3, 0, 0),
      cut(
        0,
        -0.14,
        0,
        [
          [-1, 0],
          [-2.35, -4],
          [-1.65, -4],
          [1.05, 0],
          [-1.65, 4],
          [-2.35, 4],
        ],
        0.2,
        'face',
        'y'
      ),
      cut(
        -3,
        0.28,
        -0.08,
        [
          [0, 0],
          [-0.48, 1.59],
          [0, 1.59],
          [1.46, 0],
        ],
        0.16,
        'accent'
      ),
      ...repeat(10, (i) => disc(i * 0.46 - 2, 0.12, 0.51, 0.09, 0.06, 'ink')),
    ].map(moving),
    turn('x', 21, 0, 0, 0),
    'plane flight'
  ),
  scene(
    'School bus',
    'the bus rolls forward',
    [
      ...chassis(7.5),
      panel(0, 0.98, 0, 7.46, 2.05, 2.12, [...windowRow, rect(5.77, 1.14, 0.94, 0.82, 'detail')], 'accent'),
      box(3.74, 1.82, 0, 0.08, 1, 1.91, 'ink'),
      box(4.11, 0.96, 0, 0.71, 0.76, 2.08),
    ].map(moving),
    [1.35, 0, 0],
    'transport'
  ),
  scene(
    'Tanker truck',
    'the tanker drives forward',
    [
      ...truck(8, 'accent'),
      tilt(drum(-3.97, 2.05, 0, 1.06, 5.84), 'z', -90, -3.97, 2.05, 0),
      ...[-2.6, 0.66].map((x) => drum(x, 3.08, 0, 0.32, 0.14, 'detail')),
    ].map(moving),
    [1.34, 0, 0],
    'fuel'
  ),
  scene(
    'Container ship',
    'the ship sails',
    [
      cut(
        0,
        0,
        0,
        [
          [-4, -1.3],
          [3, -1.3],
          [4.66, 0],
          [3, 1.3],
          [-4, 1.3],
        ],
        0.8,
        'detail',
        'y'
      ),
      panel(-3.21, 0.8, 0, 1.25, 1.96, 2, [rect(0.13, 0.22, 1, 0.5, 'ink')]),
      ...repeat(3, (i) =>
        panel(
          i * 1.76 - 1.45,
          0.8,
          0,
          1.67,
          1.04,
          2.22,
          [slots(0.16, 0.15, 7, 0.22, 0.7)],
          i === 2 ? 'accent' : 'body',
          0.03
        )
      ),
    ].map(moving),
    [1.4, 0, 0],
    'boat freight'
  ),
  scene(
    'Receiving',
    'the pallet enters the bay',
    [
      ...[-2.54, 2.54].map((x) => box(x, 0, -1.8, 0.9, 3.68, 0.46)),
      panel(0, 3.68, -1.8, 6, 0.64, 0.46, [rect(0.28, 0.16, 5.44, 0.32, 'ink')]),
      ...pallet(0).map(moving),
      moving(box(0, 0.71, 0.12, 2.46, 1.84, 2.24, 'accent')),
    ],
    [0, 0, -1.42],
    'dock inbound'
  ),
  scene(
    'Belt loader',
    'a parcel travels up the ramp',
    [
      ...chassis(5),
      ...[-1.47, 1.58].map((x) => box(x, 0.98, 0, 0.24, x < 0 ? 0.58 : 1.69, 1.53)),
      tilt(tray(0, 1.98, 0, 6.86, 1.86, [slots(0.26, 0.13, 22, 0.3, 1.6)]), 'z', 20, 0, 1.98, 0),
      moving(tilt(box(-1.91, 1.49, 0, 1.13, 0.88, 1.24, 'accent'), 'z', 20, -1.91, 1.49, 0)),
    ],
    [3.81, 1.39, 0],
    'airport luggage'
  ),
  scene(
    'Catering truck',
    'the cargo box rises on the lift',
    [
      ...truck(),
      link(-2.63, 1, 0, 0.62, 2.36, 0.17),
      link(0.62, 1, 0, -2.63, 2.36, 0.17),
      box(-1, 2.36, 0, 3.95, 2.19, 2.14, 'accent', 0.11),
    ],
    [0, 0.58, 0],
    'airport meals'
  ),
  scene(
    'Telehandler',
    'the boom swings up',
    [
      ...chassis(4.4),
      ...cab(-0.86),
      moving(link(-1.92, 3, 0, 3.55, 1.71, 0.53, 'accent')),
      moving(box(3.67, 1.04, 0, 0.22, 1.01, 1.86)),
      ...[-0.66, 0.66].map((z) => moving(box(4.62, 1, z, 1.89, 0.15, 0.21))),
    ],
    turn('z', 22, -1.92, 3, 0),
    'lifting equipment'
  ),
  scene(
    'Customs gate',
    'the barrier rises',
    [
      tray(0, 0, 0, 6, 4),
      panel(-2.1, 0.18, 0, 1.61, 2.65, 2, [rect(0.18, 0.28, 1.23, 0.85, 'ink')]),
      tray(-2.1, 2.83, 0, 2, 2.4),
      box(-0.93, 0.18, 0, 0.42, 1.25, 0.52, 'detail'),
      box(0.89, 1.33, 0, 3.8, 0.22, 0.22, 'accent'),
    ],
    turn('z', 64, -0.93, 1.43, 0),
    'border'
  ),
  scene(
    'EV platform',
    'the battery module lifts',
    [
      ...chassis(4.8),
      ...repeat(6, (i) => box(i * 0.72 - 1.8, 0.98, 0, 0.67, 0.42, 1.81, i === 3 ? 'accent' : 'face', 0.06)),
    ],
    [0, 0.67, 0],
    'electric car chassis'
  ),
  scene('Wall charger', 'the plug releases', charging, [0.37, 0.18, 0], 'ev power'),
  scene(
    'Charge station',
    'the connector swings free',
    [
      tray(0, -0.18, 0, 7, 3.83),
      ...charging,
      box(-2.48, 0, 0, 1.58, 3.43, 1, 'face', 0.19),
      tray(-1, 3.43, 0, 5.2, 2.12),
    ],
    turn('z', -31, 2.23, 1.27, 0),
    'ev power'
  ),
  scene(
    'Electric truck',
    'the electric cab rolls forward',
    [
      ...truck(4.8),
      box(-0.97, 0.98, 0, 2.3, 0.39, 1.82, 'accent'),
      disc(-1.46, 1.36, 0, 0.35, 0.19, 'detail'),
    ].map(moving),
    [1.02, 0, 0],
    'ev tractor'
  ),
  scene(
    'Parcel locker',
    'one locker opens',
    [
      panel(0, 0, 0, 4.9, 3.97, 1.77, grid(0.16, 0.15, 4, 4, 1.06, 0.84, 0.1)),
      panel(0.61, 1.97, 0.97, 1.06, 0.84, 0.17, [], 'accent'),
    ],
    turn('y', -63, 0.08, 1.97, 0.97),
    'delivery'
  ),
  scene(
    'Steam locomotive',
    'a puff rises from the stack',
    [
      ...chassis(6),
      ...axle(0),
      panel(-1.92, 0.98, 0, 2, 2.8, 2, [rect(0.23, 0.27, 1.54, 0.94, 'ink')]),
      tray(-1.92, 3.78, 0, 2.5, 2.41),
      tilt(drum(-0.92, 1.95, 0, 0.97, 3.9), 'z', -90, -0.92, 1.95, 0),
      drum(2.22, 2.82, 0, 0.32, 0.96, 'accent', 0.53),
      moving(orb(2.22, 4.26, 0, 0.34, 'face')),
    ],
    [-0.66, 0.71, 0],
    'train rail'
  ),
  scene(
    'Hand truck',
    'the hand truck tips back',
    [
      ...axle(0),
      tray(1, 0.29, 0, 2.64, 1.98),
      ...[-0.9, 0.9].map((z) => box(0, 0.48, z, 0.14, 3.43, 0.14, 'ink')),
      box(0, 3.91, 0, 0.18, 0.15, 2),
      box(1, 0.47, 0, 1.76, 1.41, 1.8, 'accent'),
      box(0.72, 1.88, 0, 1.19, 1.18, 1.21),
    ].map(moving),
    turn('z', 17, 0, 0.47, 0),
    'dolly'
  ),
  scene('Route planning', 'the destination pin lifts', route, [0, 0.61, 0], 'maps directions'),
  scene(
    'Dispatch desk',
    'the delivery marker moves',
    [
      tray(0, 0, 0, 5.71, 3.7),
      ...[-1.3, 1.3].map((x) =>
        panel(x, 0.18, -0.86, 2.48, 2.14, 0.21, [
          rect(0.14, 0.18, 2.2, 1.71),
          ...textLines(0.36, 0.49, 1.6, [0.68, 0.9, 0.45], 0.33),
        ])
      ),
      tray(0, 0.18, 0.62, 2.57, 0.99, grid(0.11, 0.09, 8, 3, 0.23, 0.2, 0.07)),
      disc(-1.9, 1, -0.69, 0.23, 0.1, 'accent'),
    ],
    [1.1, 0.53, 0],
    'fleet'
  ),
  scene(
    'Driver app',
    'the delivery status scrolls',
    [
      panel(0, 0, 0, 2.7, 4.82, 0.36, [
        rect(0.21, 0.26, 2.28, 4.2),
        ...textLines(0.46, 0.68, 1.83, [1, 0.88, 0.54], 0.34),
        dot(1.35, 3.78, 0.42),
      ]),
      panel(0, 1.52, 0.26, 1.96, 0.72, 0.16, [], 'accent'),
    ],
    [0, 0.66, 0],
    'phone'
  ),
  scene(
    'Load board',
    'the dispatch row is selected',
    [
      tray(0, 0, 0, 5, 3.5, grid(0.3, 0.3, 3, 4, 1.38, 0.59, 0.14)),
      box(0, 0.18, -1.12, 4.48, 0.14, 0.54, 'accent', 0.09),
    ],
    [0, 0, 1.48],
    'freight'
  ),
  scene(
    'Dispatch agent',
    'a parcel travels to the hub',
    [
      ...roads,
      ...pin(2.1, 1, 'body'),
      drum(0, 0.18, 0, 0.87, 0.26),
      box(-2, 0.38, -1, 0.77, 0.79, 0.76, 'accent'),
    ],
    [2, 0.23, 1],
    'routing'
  ),
  scene(
    'Compass',
    'the needle turns north',
    [
      ...compass,
      cut(
        0,
        0.52,
        0,
        [
          [0, -1.64],
          [0.31, 0],
          [0, 1.63],
          [-0.31, 0],
        ],
        0.14,
        'accent',
        'y'
      ),
    ],
    turn('y', 65, 0, 0, 0),
    'navigation'
  ),
  scene(
    'Radar',
    'the beam sweeps the dial',
    [...compass, cut(0, 0.53, 0, [[0, 0], ...arc(0, 0, 1.78, 0, 52)], 0.07, 'accent', 'y')],
    spin('y', 0, 0, 0),
    'tracking'
  ),
  scene(
    'Gas station',
    'the nozzle lifts',
    [
      ...charging,
      ...[-1.9, 1.9].map((x) => box(x, 0, -0.9, 0.24, 4, 0.25)),
      tray(0, 4, 0, 6.21, 4.14, [], 'accent', 0.39),
      ...[-1.9, 1.9].map((x) => drum(x, 0, 1, 0.11, 1.25)),
    ],
    [0, 0.61, 0],
    'fuel'
  ),
  scene(
    'Cable car',
    'the cabin moves along the cable',
    [
      box(0, 4, 0, 7, 0.12, 0.12, 'ink'),
      box(-2.85, 0, 0, 0.27, 4, 1.21),
      box(-0.63, 2.28, 0, 0.16, 1.72, 0.2, 'accent'),
      moving(panel(-0.63, 0.42, 0, 2.33, 1.86, 1.67, [rect(0.16, 0.18, 2, 0.86, 'ink')], 'accent')),
    ],
    [2.41, 0, 0],
    'gondola'
  ),
  scene(
    'Shipping labels',
    'a barcode label feeds out',
    [
      panel(0, 0, 0, 3.45, 2.33, 2.61, [rect(0.3, 0.83, 2.85, 0.32, 'ink')]),
      tray(0, 1.23, 2.39, 2.57, 2.27, [slots(0.21, 0.35, 14, 0.16, 1.1), rect(0.35, 1.67, 1.83, 0.31)], 'accent'),
    ],
    [0, 0, 1.09],
    'barcode printer'
  ),
  icon(
    'Pallet',
    'the top slat lifts',
    pallet(0).map((p, i) => (i === 6 ? { ...p, role: 'accent' } : p)),
    [0, 0.39, 0],
    'storage'
  ),
  icon('Pallet load', 'the corner parcel lifts', [...pallet(0), ...cargo], [0, 0.68, 0], 'cargo'),
  icon(
    'Egg carton',
    'the lid opens',
    [
      tray(0, 0, 0, 3.54, 2.41, [], 'face', 0.54),
      ...repeat(6, (i) => orb((i % 3) * 1.07 - 1.07, 1.1, i < 3 ? -0.55 : 0.55, 0.46)),
      panel(0, 0.54, -1.22, 3.54, 2.35, 0.18, [], 'accent'),
    ],
    turn('x', -43, 0, 0.54, -1.22),
    'eggs'
  ),
];
