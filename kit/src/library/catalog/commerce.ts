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
  link,
  dot,
  rect,
  line,
  grid,
  slots,
  textLines,
} from './parts.js';
import type { Point } from './parts.js';
import { food, van, axle } from './vehicles.js';
import { sheet, paper } from './office.js';
import { storefront } from '../commerce.js';

const flatIcon = author('commerce', 'icon', 'lying');
const scene = author('commerce'),
  icon = author('commerce', 'icon');
const caseParts = [
  panel(
    0,
    0,
    0,
    3.8,
    2.65,
    1.41,
    [rect(0.16, 0.96, 3.48, 0.14, 'detail'), rect(1.64, 0.82, 0.53, 0.47, 'ink')],
    'body',
    0.3
  ),
  arch(0, 2.65, 0, 0.71, 0.19, 0.28, 'accent'),
];
const bagParts = [
  panel(0, 0, 0, 2.95, 2.75, 1.56, [rect(0.86, 0.73, 1.23, 1.11)], 'body', 0.21),
  ...[-0.58, 0.39].map((z) => arch(0, 2.75, z, 0.84, 0.15, 0.17, 'accent')),
];
const bag = scene(
    'Bag',
    'the handles swing',
    [...bagParts, ...[-0.64, 0.64].map((x) => panel(x, 2.69, 0, 1.14, 0.93, 0.14, [], 'face'))],
    turn('x', 29, 0, 2.75, 0),
    'shopping'
  ),
  brief = scene('Briefcase', 'the grip folds down', caseParts, turn('x', 63, 0, 2.65, 0), 'business');
const parcels = [
  {
    ...box(0, 0, 0, 3, 2.19, 2.32, 'body', 0.09),
    decals: {
      front: [rect(0.26, 1.15, 1.21, 0.73), slots(0.41, 1.28, 8, 0.12, 0.32, 'v', true), ...textLines(0.41, 1.69, 0.68, [1], 0.2, 0.06)],
      right: [line([[0.23, 0.28], [2.09, 0.28]], 0.8, 'soft'), slots(0.36, 1.45, 2, 0.19, 0.3)],
    },
  },
  box(0, 2.19, 0, 0.52, 0.08, 2.32, 'accent'),
  box(0, 1.25, 1.18, 0.52, 0.94, 0.05, 'accent'),
];
const coins = repeat(4, (i) => drum(0, i * 0.33, 0, 1.06, 0.3, i === 3 ? 'accent' : 'body'));
const bankCard = panel(
  0,
  0,
  0,
  3.53,
  2.17,
  0.24,
  [
    rect(0.01, 0.39, 3.51, 0.41, 'ink', 0),
    rect(0.35, 1.11, 0.66, 0.53, 'accent'),
    line([[0.68, 1.12], [0.68, 1.64]], 0.7), line([[0.35, 1.38], [1.01, 1.38]], 0.7),
    ...textLines(1.34, 1.18, 1.15, [1, 0.65], 0.25),
    dot(2.87, 1.62, 0.23, 'detail'), dot(3.09, 1.62, 0.23, 'face'),
  ],
  'body',
  0.19
);
const pad = [
  tray(
    0,
    0,
    0,
    2.46,
    3.72,
    [rect(0.27, 0.24, 1.92, 0.79, 'ink'), ...grid(0.3, 1.26, 3, 4, 0.52, 0.45, 0.12)],
    'body',
    0.6
  ),
];
const column = (x: number) => drum(x, 0.3, 1, 0.23, 1.95);
const counter = panel(0, 0, 0, 3.25, 2.06, 1.83, [rect(0.26, 0.36, 1.27, 1.43), rect(1.72, 0.36, 1.27, 1.43)]);
const tee: Point[] = [
  [-1.24, 0],
  [-1.24, 2.17],
  [-1.91, 1.82],
  [-2.22, 2.84],
  [-0.81, 3.52],
  [0, 3.19],
  [0.81, 3.52],
  [2.22, 2.84],
  [1.91, 1.82],
  [1.24, 2.17],
  [1.24, 0],
];
const leaves = repeat(3, (i) => tilt(drum(0, 1.69, 0, 0.27, 1.65, 'accent', 0.016), 'z', i * 33 - 33, 0, 1.69, 0));
const register = [
  panel(0, 0, 0, 3, 1.21, 2.46, [rect(0.24, 0.33, 2.53, 0.44, 'ink')]),
  panel(0.03, 0.33, 1.46, 2.43, 0.42, 0.59, [], 'accent'),
];
const meter = repeat(4, (i) =>
  disc(i - 1.5, 1, 1, 0.41, 0.26, i === 2 ? 'accent' : 'face', [
    line([
      [0.41, 0.16],
      [0.41, 0.44],
      [0.6, 0.47],
    ]),
  ])
);
export const commerce = [
  van,
  food,
  bag,
  brief,
  anatomy({ ...storefront, id: 'store', name: 'Store' }, [
    panel(4, 4.78, 1.17, 3.56, 1.04, 0.27, [dot(0.58, 0.52, 0.28), rect(1.04, 0.39, 2.11, 0.26)], 'accent'),
  ]),
  anatomy(brief, [panel(0.96, 0.21, 0.79, 1, 0.59, 0.13, [slots(0.1, 0.1, 6, 0.15, 0.36)])]),
  anatomy(bag, [drum(1.98, 0, 0, 0.36, 2.69, 'face')]),
  anatomy(van, [box(-1, 3.26, 0, 0.26, 0.13, 2.21, 'detail')]),
  anatomy(food, [panel(-0.96, 3.72, 0, 2, 0.69, 0.18, textLines(0.2, 0.24, 1.58, [1, 0.7]))]),
  scene(
    'Commerce',
    'the parcel arrives at the shop',
    [
      tray(0, 0, 0, 6, 3.63),
      panel(-1.3, 0.18, -0.65, 2.55, 2.12, 1.66, [rect(0.3, 0.64, 1.08, 1.12), rect(1.6, 0.64, 0.72, 1.48)]),
      tray(-1.3, 2.3, -0.65, 3, 2.32),
      ...repeat(7, i => box(-2.5 + i * 0.4, 2.01, 0.48, 0.4, 0.29, 0.69, i % 2 ? 'face' : 'detail', 0.05)),
      box(2, 0.18, 1, 0.84, 0.84, 0.84, 'accent'),
    ],
    [-2.18, 0, 0],
    'store delivery'
  ),
  scene(
    'Refund',
    'the refund coin rises beside the parcel',
    [
      ...parcels.slice(0, 1),
      tilt(tray(0, 2.19, -1.77, 3, 1.22), 'x', 42, 0, 2.19, -1.16),
      disc(2.13, 0.79, 0.54, 0.79, 0.26, 'accent', [dot(0.79, 0.79, 0.48, 'face')]),
    ],
    [0, 1.23, 0],
    'returns money'
  ),
  author('commerce', 'scene', 'lying')(
    'Invoices',
    'the latest bill slides free',
    [
      ...repeat(4, (i) => sheet(i * 0.14, i * 0.09, 0)),
      ...coins.map((p, i) => drum(1.63, i * 0.2, 1.38, 0.58, 0.19, p.role)),
      moving(sheet(0.56, 0.36, 0)),
    ],
    [0.93, 0.28, 0],
    'billing'
  ),
  scene(
    'Cash drawer',
    'the till opens',
    [...register, moving(tray(0, 0.75, 1.46, 2.42, 0.74, grid(0.1, 0.09, 4, 1, 0.47, 0.54, 0.1), 'detail', 0.09))],
    [0, 0, 1.1],
    'till register'
  ),
  scene(
    'Ice cream cart',
    'the parasol turns',
    [
      ...axle(0),
      {
          ...box(0, 0.9, 0, 3.2, 1.28, 2, 'body', 0.13),
          decals: {
            front: [line([[1.32, 0.54], [1.6, 1.08], [1.88, 0.54], [1.32, 0.54]]), dot(1.6, 0.41, 0.27, 'accent')],
            top: [rect(0.13, 0.15, 1.3, 1.7, 'detail'), rect(1.77, 0.15, 1.3, 1.7, 'detail')],
          },
        },
        box(1.29, 0, 0, 0.12, 0.9, 0.83, 'detail'),
      drum(0, 2.18, 0, 0.08, 2.29),
      ...repeat(8, (i) =>
        moving(
          cut(
            0,
            4.47,
            0,
            [[0, 0], ...arc(0, 0, 2.31, i * 45, i * 45 + 45, 4)],
            0.13,
            i % 2 ? 'accent' : 'body',
            'y'
          )
        )
      ),
      orb(0, 4.71, 0, 0.14),
    ],
    turn('y', 34, 0, 4.47, 0),
    'dessert'
  ),
  scene(
    'Espresso machine',
    'the cup moves under the spout',
    [
      tray(0, 0, 0, 3.1, 3, [slots(0.26, 1.68, 13, 0.21, 1.06)]),
      box(0, 0.18, -0.78, 3, 1.82, 1.37),
      panel(0, 2, 0, 3.1, 1.25, 2.91, [
        dot(0.51, 0.56, 0.31, 'face'), line([[0.51, 0.56], [0.62, 0.39]]),
        dot(1.54, 0.52, 0.21),
        slots(2, 0.3, 5, 0.15, 0.46),
      ]),
      drum(0, 1.55, 0.81, 0.21, 0.45, 'ink'),
      moving({ ...drum(-0.7, 0.18, 0.77, 0.63, 0.86, 'accent'), decals: { top: [dot(0.63, 0.63, 0.52)] } }),
      moving(arch(-0.11, 0.61, 0.69, 0.32, 0.1, 0.16, 'accent', -90, 90)),
      drum(1.14, 0.81, 0.97, 0.075, 1.19, 'detail'),
    ],
    [0.71, 0, 0],
    'coffee'
  ),
  scene(
    'Food market stall',
    'the produce tray slides out',
    [
      box(0, 0, 0, 4, 1.56, 2.32),
      ...[-1.81, 1.81].map((x) => box(x, 1.56, 0, 0.15, 2.26, 0.15)),
      ...repeat(8, (i) => box(i * 0.56 - 1.96, 3.82, 0, 0.56, 0.24, 3.25, i % 2 ? 'accent' : 'body')),
      ...repeat(6, (i) =>
        moving(orb(((i % 3) - 1) * 0.97, 1.98, i < 3 ? -0.56 : 0.56, 0.36, i % 2 ? 'face' : 'accent'))
      ),
      moving(tray(0, 1.56, 0, 3.64, 2.21)),
    ],
    [0, 0, 0.64],
    'produce'
  ),
  scene(
    'Label printer',
    'the label feeds out',
    [
      panel(0, 0, 0, 3, 1.94, 2.2, [rect(0.3, 0.91, 2.4, 0.25, 'ink')]),
      tilt(drum(-1.19, 1.97, -0.72, 0.68, 2.38), 'z', -90, -1.19, 1.97, -0.72),
      tray(0, 0.81, 1.97, 2.04, 1.84, [slots(0.24, 0.19, 11, 0.15, 1.24)], 'accent', 0.08),
    ],
    [0, 0, 1.07],
    'barcode'
  ),
  scene(
    'Room',
    'the ottoman slides toward the sofa',
    [
      tray(0, 0, 0, 6, 5.4),
      box(-2.94, 0.18, 0, 0.12, 3.89, 5.4),
      panel(0, 0.18, -2.64, 6, 3.89, 0.12, [rect(0.6, 0.61, 1.86, 1.82), rect(3.43, 0.6, 1.85, 1.81)]),
      box(0, 0.18, -1.35, 4, 0.83, 1.65, 'face', 0.16),
      panel(0, 1.01, -1.83, 4, 1.06, 0.61),
      box(0, 0.18, 1.21, 2, 0.78, 1.25, 'accent', 0.13),
    ],
    [0, 0, -0.69],
    'furniture'
  ),
  scene(
    'Add to cart',
    'the new product drops into the bag',
    [...bagParts, moving(box(0, 3.57, 0, 1.33, 1.33, 1.04, 'accent'))],
    [0, -1.33, 0],
    'purchase'
  ),
  scene(
    'Payments',
    'the card approaches the reader',
    [...pad, moving(bankCard), box(0, 0.6, 1.43, 1.1, 0.16, 0.39, 'accent')],
    [0, 0.81, 0],
    'checkout'
  ),
  author('commerce', 'scene', 'lying')(
    'Card payment',
    'the credit card slides into the reader',
    [...pad, tray(0, 0.29, 2.58, 1.8, 1.7, [rect(0.21, 0.17, 0.54, 0.38)], 'accent', 0.09)],
    [0, 0, -1.2],
    'pos transaction'
  ),
  scene(
    'Usage meter',
    'the dial advances',
    [
      panel(0, 0, 0, 4.46, 2, 1.97),
      ...meter,
      panel(0, 2, 0, 2.41, 1, 0.17, textLines(0.21, 0.22, 1.96, [0.68, 1, 0.6])),
    ],
    turn('z', 132, 0.5, 1, 1),
    'subscription'
  ),
  icon('Bag', 'the handles tilt', bagParts, turn('x', -33, 0, 2.75, 0), 'shopping'),
  flatIcon(
    'Coupon',
    'the stub pulls away',
    [
        tray(0, 0, 0, 3, 2, [
          dot(0.69, 0.64, 0.21, 'detail'), dot(1.35, 1.37, 0.21, 'detail'),
          line([[0.62, 1.47], [1.41, 0.51]], 1.8), slots(1.93, 0.39, 4, 0.15, 1.22, 'v', true),
          slots(2.7, 0.23, 6, 0.28, 0.13, 'h'),
        ]),
        tray(1.975, 0, 0, 0.95, 2, [slots(0.27, 0.31, 3, 0.2, 1.38)], 'accent'),
      ],
    [0.62, 0, 0],
    'voucher discount'
  ),
  icon(
    'Gift',
    'the ribbon and lid lift',
    [
      {
        ...box(0, 0, 0, 2.7, 1.85, 2.7, 'body', 0.14),
        decals: { front: [rect(1.14, 0, 0.42, 1.85, 'accent', 0)], right: [rect(1.14, 0, 0.42, 1.85, 'accent', 0)] },
      },
      tray(0, 1.85, 0, 2.94, 2.94, [rect(1.26, 0, 0.42, 2.94, 'face', 0), rect(0, 1.26, 2.94, 0.42, 'face', 0)], 'accent', 0.47),
      ...[-0.46, 0.46].map((x) => arch(x, 2.31, -0.14, 0.48, 0.15, 0.28, 'accent')),
    ],
    [0, 0.65, 0],
    'present'
  ),
  icon(
    'Tag',
    'the tag swings',
    [
      cut(
        0,
        0,
        0,
        [
          [-1.9, 1],
          [-0.93, 0],
          [1.89, 0],
          [1.89, 2],
          [-0.93, 2],
        ],
        0.27
      ),
      disc(-0.96, 1, 0.27, 0.26, 0.12, 'accent', [dot(0.26, 0.26, 0.13, 'face')]),
        panel(0.62, 0.41, 0.31, 1.96, 1.18, 0.08, [slots(0.24, 0.18, 11, 0.15, 0.52, 'v', true), ...textLines(0.25, 0.86, 1.11, [1])]),
    ].map(moving),
    turn('z', 22, -0.96, 1, 0),
    'price'
  ),
  icon(
    'Package',
    'the tape peels up',
    [...parcels.slice(0, 2), moving(parcels[2])],
    turn('x', 56, 0, 2.19, 1.17),
    'box shipment'
  ),
  icon('Credit card', 'the card turns', [moving(bankCard)], turn('y', 32, 0, 0, 0), 'payment banking'),
  icon(
    'Tumbler',
    'the lid lifts',
    [
      drum(0, 0, 0, 0.8, 2.87, 'body', 1.04),
      drum(0, 2.87, 0, 1.09, 0.29, 'accent'),
      moving(drum(0, 3.16, 0, 0.92, 0.18)),
    ],
    [0, 0.44, 0],
    'coffee cup'
  ),
  icon(
    'Camp mug',
    'the lid opens',
    [
      drum(0, 0, 0, 1.35, 1.78),
      drum(0, 1.78, 0, 1.42, 0.23, 'accent'),
      arch(1.28, 0.91, -0.14, 0.69, 0.19, 0.3, 'body', -90, 90),
    ],
    turn('x', -32, 0, 1.8, -1.34),
    'coffee'
  ),
  icon(
    'Cutting board',
    'the board swings on the loop',
    [panel(0, 0, 0, 2.51, 2.93, 0.31, [], 'body', 0.31), arch(0, 2.93, -0.12, 0.63, 0.29, 0.27, 'accent')].map(
      moving
    ),
    turn('z', 17, 0, 3.34, 0),
    'kitchen'
  ),
  icon(
    'T-shirt',
    'the shirt turns',
    [cut(0, 0, 0, tee, 0.28), panel(0.61, 1.93, 0.36, 0.76, 0.62, 0.14, [], 'accent')].map(moving),
    turn('y', 25, 0, 0, 0),
    'clothing'
  ),
  icon(
    'Hoodie',
    'the hood tips back',
    [
        { ...cut(0, 0, 0, tee, 0.55), decals: { front: [
          line([[1.95, 0.31], [1.95, 1.43]]), line([[2.49, 0.31], [2.49, 1.19]]),
          line([[1.07, 3.26], [3.37, 3.26]], 0.8, 'soft'),
        ] } },
        panel(0, 0.49, 0.645, 1.87, 0.8, 0.19, [line([[0.41, 0], [0, 0.48]]), line([[1.46, 0], [1.87, 0.48]])]),
        arch(0, 3.33, 0, 0.86, 0.4, 0.6, 'accent'),
      ],
    turn('x', -33, 0, 3.33, 0),
    'clothes'
  ),
  icon(
    'Planter',
    'the leaves sway',
    [drum(0, 0, 0, 0.91, 1.37, 'body', 1.22), drum(0, 1.37, 0, 1.32, 0.32), ...leaves],
    turn('z', 17, 0, 1.69, 0),
    'plant'
  ),
  icon(
    'Vanity',
    'the faucet swivels',
    [
      counter,
      tray(0, 2.06, 0, 3.56, 2.15),
      { ...drum(0, 2.24, 0, 0.54, 0.41, 'body', 0.91), decals: { top: [dot(0.91, 0.91, 0.78, 'detail'), dot(0.91, 0.91, 0.12)] } },
      drum(0, 2.24, -0.88, 0.09, 0.91, 'detail'),
      box(0, 3.15, -0.42, 0.17, 0.14, 1.07, 'accent'),
    ],
    turn('y', 39, 0, 3.15, -0.88),
    'sink'
  ),
  icon(
    'Tea tin',
    'the lid opens',
    [
      panel(0, 0, 0, 2.17, 2.47, 1.95, [rect(0.55, 0.66, 1.07, 1.15), dot(1.08, 1.24, 0.27)]),
      box(0, 2.47, 0, 2.26, 0.53, 2.05, 'accent', 0.26),
    ],
    [0, 0.36, 0],
    'canister'
  ),
  icon(
    'Tea pouch',
    'the seal lifts',
    [
      cut(
        -1.33,
        0,
        0,
        [
          [-0.73, 0],
          [0.73, 0],
          [0.56, 1.93],
          [0.08, 3],
          [-0.08, 3],
          [-0.56, 1.93],
        ],
        2.66,
        'body',
        'x'
      ),
      panel(0, 0.58, 0.72, 1.33, 0.91, 0.06),
      box(0, 3, 0, 2.74, 0.27, 0.27, 'accent'),
    ],
    [0, 0.29, 0],
    'bag'
  ),
  icon(
    'Diamond',
    'the gem turns',
    [
      { role: 'accent', shape: { kind: 'cyl', at: [0, 0, 0], r: 0.01, h: 1.51, r2: 1.85, n: 8 } },
      { shape: { kind: 'cyl', at: [0, 1.51, 0], r: 1.85, h: 0.74, r2: 1.12, n: 8 }, role: 'accent' },
    ],
    spin('y', 0, 0, 0),
    'gem'
  ),
  icon(
    'Building',
    'the rooftop lifts',
    [
      panel(0, 0, 0, 3, 1, 2.73, [rect(1, 0.27, 1, 0.73)]),
      panel(0, 1, 0, 2.14, 2.8, 2.06, grid(0.27, 0.32, 2, 3, 0.69, 0.61, 0.22)),
      box(0, 3.8, 0, 1.22, 0.49, 1.19, 'accent'),
    ],
    [0, 0.41, 0],
    'office'
  ),
  icon(
    'Coins',
    'the top coin flips',
    [...coins, disc(1.26, 0.76, 1, 0.76, 0.16, 'face', [dot(0.76, 0.76, 0.54, 'body')])],
    { t: [0, 0.89, 0], r: { axis: 'x', deg: 180, pivot: [0, 1.14, 0] } },
    'money'
  ),
  flatIcon(
    'Cash',
    'the bundle slides out',
    [
      ...repeat(3, (i) => tray(0, 0.32 * i, 0, 3.33, 1.79, [], i === 2 ? 'accent' : 'body', 0.32)),
      box(0, 0.96, 0, 0.53, 0.06, 1.81, 'detail'),
    ],
    [0.82, 0.11, 0],
    'money bills'
  ),
  icon(
    'Receipt',
    'the paper unfurls',
    [
      panel(0, 0, 0, 2.53, 3.59, 0.18, [...paper, rect(0.24, 2.93, 2, 0.21, 'accent')]),
      ...repeat(6, (i) =>
        cut(
          -1.25 + i * 0.42,
          0,
          -0.09,
          [
            [0, 0],
            [0.21, -0.22],
            [0.42, 0],
          ],
          0.18
        )
      ),
    ].map(moving),
    turn('x', -21, 0, 3.59, 0),
    'bill'
  ),
  flatIcon(
    'Card terminal',
    'the card slides out',
    [...pad, tray(0, 0.27, 2.16, 1.9, 1.22, [], 'accent', 0.11)],
    [0, 0, 0.86],
    'pos'
  ),
  icon(
    'Safe',
    'the combination dial turns',
    [
      panel(0, 0, 0, 3, 2.64, 2.51, [rect(0.22, 0.23, 2.56, 2.18), rect(2, 0.86, 0.29, 0.92, 'ink')]),
      disc(-0.45, 1.31, 1.27, 0.65, 0.21, 'accent', [
        line(
          [
            [0.65, 0.64],
            [0.65, 0.19],
          ],
          2
        ),
      ]),
    ],
    turn('z', 143, -0.45, 1.31, 1.27),
    'vault'
  ),
  icon(
    'Bank',
    'the pediment lifts',
    [
      tray(0, 0, 0, 4.37, 2.8, [], 'face', 0.3),
      ...[-1.55, -0.52, 0.52, 1.55].map(column),
      box(0, 1.17, -0.91, 3.53, 1.08, 0.28),
      cut(
        0,
        2.25,
        -1.36,
        [
          [-2.23, 0],
          [0, 1.33],
          [2.23, 0],
        ],
        2.72,
        'accent'
      ),
    ],
    [0, 0.36, 0],
    'finance'
  ),
  icon(
    'Basket',
    'the handle swivels',
    [
      box(0, 0, 0, 3, 1.19, 2.15, 'body', 0.21),
      tray(0, 1.19, 0, 3.19, 2.32, [rect(0.17, 0.17, 2.85, 1.98, 'detail')]),
      arch(0, 1.37, -0.11, 1.43, 0.23, 0.22, 'accent'),
    ],
    turn('x', -48, 0, 1.37, 0),
    'shopping'
  ),
  icon(
    'Percent',
    'the diagonal pivots',
    [
      arch(-0.94, 2.4, 0, 0.61, 0.26, 0.31, 'body', 0, 359),
      arch(0.94, 0.64, 0, 0.61, 0.26, 0.31, 'body', 0, 359),
      link(-1.26, 0.13, 0.18, 1.26, 2.96, 0.23, 'accent'),
    ],
    turn('z', 12, 0, 1.5, 0),
    'discount'
  ),
  icon(
    'Piggy bank',
    'the coin drops into the slot',
    [
      {
        ...panel(0, 0.46, 0, 3.17, 2.12, 1.67, [], 'body', 0.91),
        decals: { front: [dot(2.45, 0.88, 0.1)], top: [rect(1.04, 0.74, 1.09, 0.19, 'ink')] },
      },
      tilt(disc(1.44, 1.41, 0, 0.48, 0.42, 'face', [dot(0.31, 0.48, 0.075), dot(0.65, 0.48, 0.075)]), 'y', 90, 1.44, 1.41, 0),
      ...[-0.87, 0.87].map((x) => box(x, 0, 0, 0.47, 0.58, 1.06)),
      ...[-0.59, 0.35].map(z => cut(0.92, 2.26, z, [[-0.44, 0], [0.26, 0.78], [0.37, 0]], 0.24)),
      arch(-1.75, 1.68, -0.07, 0.31, 0.1, 0.14, 'detail', 0, 300),
      disc(0, 3.34, -0.055, 0.53, 0.11, 'accent', [dot(0.53, 0.53, 0.39, 'accent'), line([[0.53, 0.32], [0.53, 0.74]])]),
    ],
    [0, -1.23, 0],
    'savings'
  ),
];
