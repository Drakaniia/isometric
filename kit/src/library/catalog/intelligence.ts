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
  poly,
  line,
  grid,
  slots,
  textLines,
  gearProfile,
} from './parts.js';
import type { Vec3 } from './parts.js';
import { spark, browserFace } from './network.js';
const scene = author('ai'),
  icon = author('ai', 'icon');
export const head = [
  panel(
    0,
    0,
    0,
    2.4,
    1.75,
    1.35,
    [rect(0.27, 0.39, 1.86, 0.92, 'ink', 0.34), dot(0.81, 0.84, 0.17, 'face'), dot(1.59, 0.84, 0.17, 'face')],
    'body',
    0.4
  ),
  drum(0, 1.75, 0, 0.08, 0.46, 'detail'),
  orb(0, 2.27, 0, 0.2, 'accent'),
  ...[-1.32, 1.32].map((x) => box(x, 0.57, 0, 0.24, 0.6, 0.6, 'detail', 0.1)),
];
const mic = [
  drum(0, 0, 0, 0.94, 0.23),
  drum(0, 0.23, 0, 0.16, 0.6, 'detail'),
  arch(0, 1.84, -0.13, 1.16, 0.18, 0.26, 'body', 180, 360),
  moving(
    panel(
      0,
      1.32,
      0,
      1.32,
      2.02,
      0.85,
      [slots(0.38, 0.38, 5, 0.14, 0.68), dot(0.66, 1.57, 0.15, 'accent')],
      'body',
      0.62
    )
  ),
];
export const cursor = cut(
  0,
  0,
  0,
  [
    [0, 2.8],
    [0, 0.32],
    [0.64, 0.96],
    [1.08, 0.06],
    [1.56, 0.31],
    [1.07, 1.18],
    [2, 1.18],
  ],
  0.32,
  'accent'
);
export const photo = panel(0, 0, 0, 3.6, 2.6, 0.32, [
  poly(
    [
      [0.25, 2.34],
      [1.38, 0.85],
      [2, 1.65],
      [2.58, 1.11],
      [3.35, 2.34],
    ],
    'detail'
  ),
  dot(2.7, 0.59, 0.26, 'face'),
]);
export const lens = [
  arch(0, 1.6, 0, 1.23, 0.25, 0.35, 'body', 0, 359),
  link(0.77, 0.8, 0.17, 1.92, -0.35, 0.43, 'accent'),
];
const drone = [
  box(0, 0.5, 0, 1.5, 0.53, 1.5, 'body', 0.28),
  disc(0, 0.66, 0.75, 0.23, 0.2, 'ink'),
  ...repeat(4, (i) => {
    const x = i % 2 ? 1.54 : -1.54,
      z = i < 2 ? 1.54 : -1.54;
    return [
      tilt(box(x / 2, 0.62, z / 2, 2, 0.16, 0.16, 'detail'), 'y', x === z ? -45 : 45, x / 2, 0.62, z / 2),
      drum(x, 0.45, z, 0.27, 0.58),
      {
          ...drum(x, 1.03, z, 0.81, 0.09, 'accent'),
          decals: { top: [line([[0.29, 0.49], [1.33, 1.13]], 1.6), dot(0.81, 0.81, 0.16, 'face')] },
        },
    ];
  }),
];
const vacuum = [
  drum(0, 0, 0, 1.25, 0.46),
  {
    ...drum(0, 0.46, 0, 1.18, 0.14, 'face'),
    decals: { top: [dot(1.92, 1.19, 0.12), slots(0.46, 0.74, 3, 0.11, 0.86)] },
  },
  drum(0, 0.6, 0, 0.42, 0.21, 'accent'),
];
const botWheels = repeat(3, (i) =>
  [-1.1, 0.9].map((z) => disc(i - 1, 0.39, z, 0.39, 0.2, 'ink', [dot(0.39, 0.39, 0.21, 'face')]))
);
const scan = [
  drum(-1.74, 0, 0, 0.68, 0.19),
  drum(-1.74, 0.19, 0, 0.12, 2.3),
  tilt(panel(-1.74, 2.32, 0, 1.63, 0.8, 0.88, [dot(1.25, 0.4, 0.18)], 'face'), 'z', -25, -1.74, 2.72, 0),
];
const paper = [...textLines(0.3, 0.42, 1.92, [0.58, 1, 0.86, 0.7, 1, 0.9, 0.56], 0.37)];
const imageCard = [photo, spark(1.62, 2.49, 0.31, 0.71)];
const path = repeat(6, (i) => drum(i * 0.8 - 2, 0, 0, 0.32, 0.27, i === 3 ? 'accent' : 'body'));
export const intelligence = [
  icon(
    'Sparkles',
    'the star turns',
    [spark(0, 0, 0, 1.23), spark(-1.45, 1.35, 0, 0.58, 'body')],
    turn('z', 43, 0, 0, 0),
    'magic generate'
  ),
  icon(
    'Robot',
    'the antenna extends',
    head.map((p, i) => (i === 1 || i === 2 ? moving(p) : p)),
    [0, 0.27, 0],
    'bot android'
  ),
  icon('Microphone', 'the microphone tilts', mic, turn('x', -29, 0, 2, 0), 'audio voice record'),
  icon(
    'GPU',
    'the twin fans turn',
    [
      panel(0, 0, 0, 4, 1.78, 0.67),
      box(2.09, -0.28, 0, 0.18, 2.34, 1.15, 'detail'),
      ...[-0.91, 0.91].flatMap((x) => [
        disc(x, 0.88, 0.34, 0.73, 0.14, 'ink'),
        { ...cut(x, 0.88, 0.49, gearProfile(6, 0.62, 0.28), 0.11, 'accent'), group: x < 0 ? 'left' : 'right' },
      ]),
    ],
    [-0.91, 0.91].map((x) => ({ group: x < 0 ? 'left' : 'right', ...spin('z', x, 0.88, 0.49) })),
    'graphics card'
  ),
  icon(
    'Thought bubble',
    'the last thought rises',
    [
      panel(
        0,
        0.54,
        0,
        3.2,
        1.88,
        0.65,
        [dot(0.85, 0.94, 0.15), dot(1.6, 0.94, 0.15), dot(2.35, 0.94, 0.15)],
        'body',
        0.93
      ),
      orb(-1.3, 0.34, 0, 0.28),
      orb(-1.86, -0.17, 0, 0.19, 'accent'),
    ],
    [0.18, 0.23, 0],
    'thinking'
  ),
  icon(
    'Eye',
    'the pupil looks across',
    [
      cut(0, 0, 0, [...arc(0, -1.25, 2.42, 30, 150), ...arc(0, 1.25, 2.42, 210, 330)], 0.35),
      disc(0, 0, 0.35, 0.76, 0.18, 'accent', [dot(0.76, 0.76, 0.36), dot(0.62, 0.61, 0.11, 'body')]),
    ],
    [0.49, 0, 0],
    'vision'
  ),
  icon(
    'Agent cursor',
    'the pointer approaches the star',
    [cursor, spark(-0.64, 3, 0, 0.62, 'body')],
    [-0.37, 0.16, 0],
    'mouse pointer'
  ),
  icon(
    'AI chat',
    'the star rotates inside the bubble',
    [
      panel(0, 0.47, 0, 3.2, 2.55, 0.58, [], 'body', 1.1),
      cut(
        0,
        0,
        0,
        [
          [0.2, 0.8],
          [1, -0.12],
          [1.15, 1],
        ],
        0.43
      ),
      spark(0, 1.75, 0.29, 0.92),
    ],
    turn('z', 44, 0, 1.75, 0.29),
    'message'
  ),
  icon(
    'AI pen',
    'the pen draws a diagonal stroke',
    [
      tilt(panel(0, 0, 0, 0.68, 2.86, 0.56, [], 'body', 0.2), 'z', -38, 0, 0, 0),
      cut(
        0,
        0,
        0,
        [
          [-0.28, -0.23],
          [-0.52, -0.68],
          [0.28, 0.23],
        ],
        0.24,
        'detail'
      ),
      spark(2, 2.62, 0, 0.53),
      spark(-0.87, 0.95, 0, 0.32),
    ].map((p, i) => (i < 2 ? moving(p) : p)),
    [0.62, 0, 0],
    'write pencil'
  ),
  icon(
    'Send',
    'the paper plane flies',
    [
      cut(
        0,
        0,
        0,
        [
          [-1.4, 1],
          [0.2, -2.25],
          [1.55, 1],
          [0.08, 0.64],
        ],
        0.18,
        'body',
        'y'
      ),
      cut(
        0,
        0,
        0,
        [
          [-0.1, 1],
          [0.2, -2.25],
          [0.16, 1],
        ],
        0.38,
        'accent',
        'y'
      ),
    ].map(moving),
    [0, 0.38, -0.9],
    'paper plane'
  ),
  icon('AI image', 'the star spins over the picture', imageCard, turn('z', 50, 1.62, 2.49, 0.31), 'photo'),
  icon(
    'AI search',
    'the lens scans the star',
    [...lens.map(moving), spark(0, 1.6, 0.06, 0.61)],
    [0.36, 0.18, 0],
    'magnify'
  ),
  icon(
    'Smart speaker',
    'the listening ring pulses',
    [
      drum(0, 0, 0, 1.18, 2.5),
      drum(0, 2.5, 0, 1.17, 0.16, 'accent'),
      moving({ ...drum(0, 2.66, 0, 1.17, 0.16), decals: { top: [dot(1.17, 1.17, 0.28, 'detail'), line([[0.41, 1.17], [0.71, 1.17]]), line([[1.63, 1.17], [1.93, 1.17]]), line([[1.78, 1.02], [1.78, 1.32]])] } }),
      ...repeat(3, (i) => orb(0, 0.75 + i * 0.36, 1.17, 0.06, 'ink')),
    ],
    [0, 0.18, 0],
    'sound voice'
  ),
  author('ai', 'icon', 'lying')('Drone', 'the quadcopter banks', drone.map(moving), turn('z', 14, 0, 0.5, 0), 'flight uav'),
  icon(
    'Robotic arm',
    'the gripper swings',
    [
      drum(0, 0, 0, 0.88, 0.28),
      link(0, 0.28, 0, 0.41, 2.38, 0.56),
      disc(0.41, 2.38, -0.34, 0.43, 0.68, 'detail'),
      ...[
        link(0.41, 2.38, 0, 2.41, 2.38, 0.36),
        link(2.41, 2.38, 0, 2, 1.65, 0.21, 'accent'),
        link(2.41, 2.38, 0, 2.82, 1.65, 0.21, 'accent'),
      ].map(moving),
    ],
    turn('z', -23, 0.41, 2.38, 0),
    'robot factory',
    'robotic-arm-icon'
  ),
  icon(
    'Chatbot',
    'the message appears',
    [
      panel(0, 0.4, 0, 3, 1.96, 0.44, [dot(1, 0.96, 0.19), dot(2, 0.96, 0.19)], 'body', 0.62),
      cut(
        0,
        0,
        0,
        [
          [0.54, 0.8],
          [1.48, -0.13],
          [1.48, 1.11],
        ],
        0.24
      ),
      drum(0, 2.36, 0, 0.085, 0.48),
      orb(0, 2.97, 0, 0.18, 'accent'),
    ].map(moving),
    [0, 0.41, 0],
    'bot chat'
  ),
  scene(
    'Delivery robot',
    'the parcel lifts off the carrier',
    [
      ...botWheels,
      panel(0, 0.69, 0, 3.15, 1.34, 1.8, [dot(0.45, 0.62, 0.13), dot(2.7, 0.62, 0.13), slots(1, 0.46, 7, 0.18, 0.38)]),
      panel(0, 2.03, 0, 1.38, 0.81, 1.2, [rect(0.19, 0.2, 0.71, 0.38), slots(0.29, 0.27, 5, 0.1, 0.23)], 'accent', 0.06),
      box(-1.36, 2.03, 0, 0.13, 1.24, 0.14),
    ],
    [0, 0.62, 0],
    'courier'
  ),
  scene(
    'Robot vacuum',
    'the cleaner leaves its dock',
    [panel(-2, 0, 0, 1, 0.99, 2, [rect(0.16, 0.22, 0.68, 0.21, 'ink'), dot(0.5, 0.67, 0.07)]), ...vacuum.map(moving)],
    [1.73, 0, 0],
    'roomba cleaning'
  ),
  scene(
    'Robot dog',
    'the head looks up',
    [
      panel(0, 1.46, 0, 2.85, 0.85, 1.24, [slots(0.87, 0.21, 7, 0.18, 0.4)], 'body', 0.28),
      moving({ ...panel(1.64, 1.94, 0, 1, 0.87, 1.1, [], 'accent'), decals: { front: [dot(0.72, 0.42, 0.13)], right: [rect(0.12, 0.21, 0.86, 0.44, 'ink'), dot(0.34, 0.43, 0.09, 'face'), dot(0.76, 0.43, 0.09, 'face')] } }),
      ...repeat(4, (i) => {
        const x = i % 2 ? 1 : -1,
          z = i < 2 ? -0.61 : 0.61;
        return [
          link(x, 1.73, z, x - 0.44, 0.84, 0.27),
          link(x - 0.44, 0.84, z, x, 0, 0.24, 'detail'),
          orb(x - 0.44, 0.84, z, 0.19, 'ink'),
        ];
      }),
    ],
    turn('z', 23, 1.2, 2, 0),
    'quadruped'
  ),
  scene(
    'Image generation',
    'the new image rises',
    [
      ...imageCard.map(moving),
      tray(0, -0.18, 0.83, 4, 1.73, [...textLines(0.28, 0.96, 2.7, [1, 0.6]), dot(3.51, 1.12, 0.24, 'accent')]),
    ],
    [0, 0.62, 0],
    'photo prompt'
  ),
  scene(
    'Code completion',
    'the suggestion slides into place',
    [
      panel(0, 0, 0, 4, 3, 0.3, browserFace),
      panel(
        0.57,
        0.52,
        0.42,
        3,
        1.4,
        0.32,
        textLines(0.29, 0.24, 2.3, [0.52, 0.91, 0.74], 0.36, 0.1, 'ink'),
        'accent'
      ),
    ],
    [0, 0.6, 0],
    'editor'
  ),
  scene(
    'Transcription',
    'the waveform advances',
    [
      ...mic.map((p) => ({ ...p, group: undefined })),
      tray(3, 0, 0, 3.6, 3.3, textLines(0.35, 0.4, 2.74, [1, 0.7, 0.86, 1], 0.38)),
      panel(3, 0.18, 0.92, 2.57, 0.85, 0.29, [slots(0.3, 0.18, 10, 0.21, 0.47)], 'accent'),
    ],
    [0, 0, -1.58],
    'speech audio'
  ),
  scene(
    'Humanoid robot',
    'the robot waves',
    [
      ...head.map((p) => ({
        ...p,
        shape: { ...p.shape, at: [p.shape.at[0], p.shape.at[1] + 3.48, p.shape.at[2]] as Vec3 },
      })),
      panel(0, 1.81, 0, 1.93, 1.67, 1.25, [rect(0.47, 0.47, 0.99, 0.48, 'accent')]),
      ...[-0.54, 0.54].flatMap((x) => [
        box(x, 0.28, 0, 0.5, 1.53, 0.61),
        box(x, 0, 0.24, 0.65, 0.28, 1.2, 'detail', 0.11),
      ]),
      link(-0.99, 3, 0, -1.45, 1.77, 0.38),
      link(0.99, 3, 0, 1.73, 3, 0.38),
      moving(link(1.73, 3, 0, 2, 4.33, 0.4, 'accent')),
    ],
    turn('z', 36, 1.73, 3, 0),
    'android'
  ),
  scene(
    'Warehouse robot',
    'the shelf rises on the carrier',
    [
      ...botWheels,
      box(0, 0.65, 0, 3, 0.41, 2, 'accent'),
      ...repeat(3, (i) => moving(tray(0, 1.06 + i, 0, 3, 2))),
      ...[-1.23, 1.23].map((x) => moving(box(x, 1.24, 0, 0.14, 1.82, 0.14))),
      moving(box(0, 3.24, 0, 1.27, 0.66, 1.12, 'accent')),
    ],
    [0, 0.44, 0],
    'automation inventory'
  ),
  scene(
    'Document parsing',
    'the extracted sheet moves forward',
    repeat(4, (i) =>
      panel(
        0,
        0,
        i * 0.73,
        2.55,
        3.2,
        0.15,
        i === 3 ? [...paper, rect(0.32, 2.67, 1.35, 0.23)] : paper,
        i === 3 ? 'accent' : 'body'
      )
    ),
    [0, 0, 0.68],
    'ocr files'
  ),
  scene(
    'Vector search',
    'the nearest point rises from the cloud',
    [
      tray(0, 0, 0, 4.6, 4.6, grid(0.32, 0.32, 4, 4, 0.9, 0.9, 0.11)),
      ...repeat(14, (i) =>
        orb(Math.sin(i * 8) * 1.65, 0.63 + (i % 4) * 0.76, Math.cos(i * 3) * 1.7, 0.15, 'detail')
      ),
      orb(0, 1.89, 0, 0.42, 'accent'),
    ],
    [0, 1.12, 0],
    'embedding'
  ),
  scene(
    'Attention',
    'the focus shifts between tokens',
    [
      ...path,
      arch(0, 0.28, -0.06, 2, 0.07, 0.1),
      arch(0.4, 0.28, -0.06, 1.2, 0.07, 0.1),
      orb(0.4, 0.52, 0, 0.19, 'accent'),
    ],
    [0.8, 0, 0],
    'transformer'
  ),
  author('ai', 'scene', 'lying')(
    'Redaction',
    'the privacy bar covers the line',
    [
      tray(0, 0, 0, 3, 4, textLines(0.27, 0.34, 2.47, [0.5, 1, 0.8, 0.89, 1, 0.42, 0.92], 0.48, 0.13)),
      box(0, 0.18, -0.98, 2.39, 0.09, 0.33, 'accent', 0.04),
    ],
    [0, 0, 1.42],
    'privacy document'
  ),
  scene(
    'Obstacle avoidance',
    'the rover steers around the planter',
    [
      ...vacuum.map(moving),
      drum(3, 0, 0, 0.63, 1.24, 'body', 0.91),
      ...repeat(3, (i) => tilt(drum(3, 1.24, 0, 0.27, 1.71, 'detail', 0.03), 'z', (i - 1) * 27, 3, 1.24, 0)),
    ],
    turn('y', 65, 3, 0, 0),
    'navigation'
  ),
  scene(
    'Missing item check',
    'the sensor examines the empty slot',
    [
      ...scan,
      tray(1, 0, 0, 3.4, 2.52, grid(0.16, 0.25, 3, 2, 0.93, 0.95, 0.14)),
      ...repeat(5, (i) => drum((i % 3) * 1.07 - 0.07, 0.18, i < 3 ? -0.53 : 0.53, 0.32, 1)),
      orb(-1.09, 2.36, 0.48, 0.15, 'accent'),
    ],
    [2.98, -1.89, 0],
    'camera inspection'
  ),
  scene(
    '3D scanning',
    'the scan ring travels up the sample',
    [...scan, drum(0.8, 0, 0, 1.48, 0.3), drum(0.8, 0.3, 0, 0.82, 2), drum(0.8, 0.38, 0, 0.97, 0.16, 'accent')],
    [0, 1.67, 0],
    'lidar'
  ),
  scene(
    'Dimensioning',
    'the scanner measures the carton',
    [
      tray(0, 0, 0, 4, 4, [slots(0.28, 3.48, 16, 0.22, 0.32)]),
      box(0, 0.18, 0, 2, 2, 2),
      ...[-1.47, 1.47].map((x) => drum(x, 0.18, 0, 0.07, 3.35)),
      box(0, 3.48, 0, 3.26, 0.22, 0.44, 'accent'),
    ],
    [0, -1.02, 0],
    'measurement'
  ),
];
