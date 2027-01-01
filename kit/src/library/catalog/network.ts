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
  grid,
  slots,
  textLines,
  gearProfile,
} from './parts.js';
import type { Point, Decal, Role, Vec3 } from './parts.js';

const data = author('data'),
  small = author('data', 'icon');
const code = author('code'),
  glyph = author('code', 'icon');

function cloudBody() {
  return cut(
    0,
    0.25,
    -0.5,
    [
      [-2, 0],
      ...arc(-1.4, 0.63, 0.75, 220, 106, 8),
      ...arc(0, 1.1, 1.25, 167, 13, 14),
      ...arc(1.4, 0.63, 0.75, 74, -40, 8),
      [2, 0],
    ],
    1
  );
}
const cloud = data(
  'Cloud',
  'the cloud floats above its pad',
  [tray(0, 0, 0, 5, 2.1), moving(cloudBody()), moving(panel(0, 0.6, 0.62, 1.2, 0.24, 0.23, [], 'accent'))],
  [0, 0.48, 0],
  'hosting weather'
);
function disks(x: number, z: number, n: number, r = 1) {
  return repeat(n, (i) => drum(x, 0.18 + i * 0.72, z, r, 0.55, i === n - 1 ? 'accent' : 'body'));
}
function node(x: number, z: number, role: Role = 'body', y = 0) {
  return {
    ...box(x, y, z, 1, 1, 1, role, 0.13),
    decals: { front: [rect(0.18, 0.24, 0.64, 0.21, 'ink'), ...repeatDots(2, 0.28, 0.69)] },
  };
}
function chip(y: number) {
  return [
    tray(0, y, 0, 2.6, 2.6, [], 'body', 0.5),
    tray(0, y + 0.5, 0, 1.4, 1.4, [dot(0.25, 1.15, 0.07), slots(0.34, 0.35, 4, 0.14, 0.72, 'h')], 'accent', 0.22),
    ...[-1, 1].flatMap((s) =>
      repeat(4, (i) => [
        box(s * 1.55, y + 0.18, i * 0.55 - 0.825, 0.5, 0.12, 0.14, 'detail'),
        box(i * 0.55 - 0.825, y + 0.18, s * 1.55, 0.14, 0.12, 0.5, 'detail'),
      ])
    ),
  ];
}
const pair = [node(-1.6, 0), node(1.6, 0), box(0, 0.45, 0, 2.2, 0.09, 0.1, 'ink')];
const ports = (x: number, y: number, z: number) =>
  panel(x, y, z, 2, 0.58, 1.7, [dot(0.25, 0.29, 0.08, 'accent'), slots(0.65, 0.16, 8, 0.14, 0.26)]);
const channels = repeat(3, (i) => box(0, 0.22, i - 1, 5, 0.11, 0.16, 'detail'));
export const infrastructure = [
  cloud,
  anatomy(
    cloud,
    [-2, 2].map((x) => drum(x, 0.18, 0.73, 0.09, 0.09, 'detail'))
  ),
  data(
    'Cloud storage',
    'the data block uploads to the cloud',
    [
      tray(0, 0, 0, 5.8, 3.5),
      moving(cloudBody()),
      ...[-2, 2].flatMap((x) => [
        box(x, 0.18, 1, 1.2, 0.76, 0.8, 'face', 0.09),
        panel(x, 0.94, 1, 1.2, 0.3, 0.8, [dot(0.26, 0.15, 0.07)]),
      ]),
      moving(box(0, 0.45, 0.96, 0.58, 0.58, 0.58, 'accent', 0.06)),
    ],
    [0, 0.85, 0],
    'backup hosting'
  ),
  data(
    'Server rack',
    'the upper tray slides out',
    [
      tray(0, 0, 0, 3, 2.7),
      ...repeat(5, (i) => (i === 4 ? moving(ports(0, 0.18 + 0.63 * i, 0)) : ports(0, 0.18 + 0.63 * i, 0))),
      ...[-1.15, 1.15].map((x) => box(x, 0.18, 0, 0.16, 3.4, 2, 'face')),
      tray(0, 3.58, 0, 2.5, 2),
    ],
    [0, 0, 1],
    'blade compute modular',
    'blade-server-rack'
  ),
  data(
    'Satellite',
    'the solar wings turn toward the sun',
    [
      panel(0, 0, 0, 1.6, 1.6, 1.6, [rect(0.18, 0.18, 1.24, 1.24, 'detail'), slots(0.4, 0.38, 5, 0.16, 0.8, 'h')]),
      drum(0, 1.6, 0, 0.28, 0.36),
      drum(0, 1.96, 0, 0.18, 0.48, 'accent', 0.93),
      orb(0, 2.7, 0, 0.12, 'ink'),
      drum(0, 2.44, 0, 0.045, 0.26, 'detail'),
      ...[-1, 1].map((s) => box(s * 1.075, 0.74, 0, 0.55, 0.12, 0.12, 'ink')),
      ...[-2.65, 2.65].map((x) =>
        moving(tray(x, 0.72, 0, 2.6, 1.55, grid(0.11, 0.115, 4, 2, 0.55, 0.63, 0.06, { fill: 'detail' })))
      ),
    ],
    turn('x', 42, 0, 0.8, 0),
    'space orbit solar'
  ),
  data(
    'Wi-Fi router',
    'the aerials tilt back',
    [
      tray(0, 0, 0, 4.2, 2.7, [], 'detail'),
      {
        ...box(0, 0.18, 0, 4, 0.65, 2.6, 'body', 0.12),
        decals: {
          front: [...repeatDots(5, 0.36, 0.32), slots(2.45, 0.18, 8, 0.15, 0.28)],
          top: [slots(0.46, 0.67, 7, 0.16, 1.46), ...[0.37, 0.65, 0.93].map(r => line(arc(2.76, 1.94, r, 224, 316))), dot(2.76, 1.94, 0.08)],
        },
      },
      ...repeat(4, (i) => moving(drum(i * 1.06 - 1.59, 0.83, -1, 0.095, 2.4, i === 3 ? 'accent' : 'body', 0.056))),
    ],
    turn('x', -24, 0, 0.83, -1),
    'wifi wireless internet'
  ),
  data('Database tiers', 'the top tier separates', disks(0, 0, 3, 1.55), [0, 0.85, 0], 'storage stack'),
  data(
    'Database shards',
    'the active shard slides out',
    repeat(3, (i) =>
      repeat(4, (j) => {
        const profile: Point[] = [[0, 0], ...arc(0, 0, 1.68, j * 90 + 2, j * 90 + 88)];
        return cut(0, i * 0.58, 0, profile, 0.5, i === 2 && j === 0 ? 'accent' : 'body', 'y');
      })
    ),
    [0.58, 0, 0.58],
    'partition storage'
  ),
  data(
    'Event stream',
    'the event travels along the middle rail',
    [
      tray(0, 0, 0, 6, 3),
      ...channels,
      ...repeat(5, (i) => box(i - 2, 0.33, i % 2 ? 1 : -1, 0.7, 0.35, 0.65, 'body', 0.06)),
      box(-2, 0.33, 0, 0.57, 0.5, 0.57, 'accent', 0.07),
    ],
    [4, 0, 0],
    'queue message broker'
  ),
  author('data', 'scene', 'lying')(
    'Chip package',
    'the die lifts from its socket',
    [
      tray(0, 0, 0, 4, 4, grid(0.3, 0.3, 8, 8, 0.32, 0.32, 0.12)),
      ...chip(0.73),
      moving(tray(0, 2, 0, 2.4, 2.4, [], 'accent')),
    ],
    [0, 0.68, 0],
    'cpu processor exploded'
  ),
  author('data', 'scene', 'lying')(
    'Silicon wafer',
    'the selected die lifts off the wafer',
    [
      {
        ...drum(0, 0, 0, 2.3, 0.25),
        decals: {
          top: grid(0.3, 0.3, 9, 9, 0.39, 0.39, 0.06, { skip: (c, r) => Math.hypot(c - 4, r - 4) > 4.25 }),
        },
      },
      box(0.45, 0.25, 0.45, 0.4, 0.33, 0.4, 'accent'),
    ],
    [0, 1.12, 0],
    'semiconductor fabrication'
  ),
  data(
    'Data sync',
    'the packet crosses between storage nodes',
    [
      ...pair,
      box(-0.78, 0.51, 0, 0.42, 0.4, 0.42, 'accent', 0.06),
      ...[-1.6, 1.6].map((x) => tray(x, 1, 0, 1, 1, [dot(0.5, 0.5, 0.18)])),
    ],
    [1.56, 0, 0],
    'transfer replication'
  ),
  data(
    'Backups',
    'the second drive slides into place',
    [
      ...[-1, 1].flatMap((x, i) =>
        [
          panel(x, 0, i * 0.64, 1.65, 2.35, 1.5, [...repeatDots(3, 0.32, 0.44), slots(0.3, 1, 5, 0.21, 0.4)]),
          tray(x, 2.35, i * 0.64, 1.65, 1.5, [], i ? 'accent' : 'face'),
        ].map((p) => (i ? moving(p) : p))
      ),
    ],
    [0, 0, -0.64],
    'copy recovery'
  ),
  data(
    'Planetary rover',
    'the mast turns to scan the terrain',
    [
      box(0, 0.92, 0, 4, 0.6, 2.25, 'body', 0.14),
      ...repeat(3, (i) =>
        [-1.4, 1.13].map((z) => disc(i * 1.48 - 1.48, 0.58, z, 0.58, 0.27, 'ink', [dot(0.58, 0.58, 0.31, 'face')]))
      ),
      tray(0, 1.52, 0, 3.8, 2.1, grid(0.18, 0.14, 5, 3, 0.62, 0.55, 0.08)),
      drum(1, 1.7, 0, 0.12, 1.55),
      moving(panel(1, 3.25, 0, 1.3, 0.73, 0.65, [dot(0.39, 0.36, 0.22), dot(0.91, 0.36, 0.15)], 'accent')),
    ],
    turn('y', 58, 1, 3.25, 0),
    'mars space robot'
  ),
  small(
    'Server',
    'the drive ejects',
    [
      tray(0, 0, 0, 2.75, 2.5),
      panel(0, 0.18, 0, 1.7, 2.8, 1.65, [slots(0.3, 1.3, 6, 0.2, 0.55), dot(0.34, 2.42, 0.09)]),
      panel(0, 2.23, 0.94, 1.28, 0.4, 0.24, [], 'accent'),
    ],
    [0, 0, 0.55],
    'computer tower'
  ),
  small(
    'Container',
    'the payload pops up',
    [
      tray(0, 0, 0, 3, 3),
      box(0, 0.18, 0, 1.75, 1.9, 1.75, 'accent', 0.13),
      ...[-1.38, 1.38].flatMap((a) => [box(a, 0.18, 0, 0.24, 1.18, 3), box(0, 0.18, a, 2.52, 1.18, 0.24)]),
    ],
    [0, 0.75, 0],
    'box cargo'
  ),
  small(
    'Deploy',
    'the build lifts off',
    [
      tray(0, 0, 0, 2.4, 2.4, [rect(0.42, 0.42, 1.56, 1.56, 'detail')]),
      box(0, 0.88, 0, 1.65, 1.65, 1.65, 'accent', 0.14),
    ],
    [0, 0.92, 0],
    'release build'
  ),
  small(
    'API',
    'a request crosses the connection',
    [...pair, orb(-0.73, 0.5, 0, 0.23, 'accent')],
    [1.46, 0, 0],
    'endpoints request'
  ),
  small(
    'Network',
    'the central hub rises',
    [node(0, 0, 'accent'), node(2, 0), node(0, 2), box(1, 0.4, 0, 1, 0.12, 0.12), box(0, 0.4, 1, 0.12, 0.12, 1)],
    [0, 0.43, 0],
    'nodes graph'
  ),
  small(
    'Queue',
    'the next item leaves the queue',
    repeat(4, (i) => ({
      ...box(i * 0.65, 0, 0, 0.32, 1.83, 1.9, i === 3 ? 'accent' : 'body'),
      decals: { right: [rect(0.24, 0.26, 0.35, 0.34), ...textLines(0.24, 0.85, 1.42, [1, 0.72, 0.88], 0.26, 0.08, 'ink')] },
    })),
    [0.72, 0, 0],
    'buffer jobs'
  ),
  author('data', 'icon', 'lying')('Chip', 'the processor lifts', chip(0), [0, 0.42, 0], 'cpu silicon'),
];

function repeatDots(n: number, x: number, y: number): Decal[] {
  return Array.from({ length: n }, (_, i) => dot(x + i * 0.28, y, 0.065, i ? 'ink' : 'accent'));
}
export const browserFace = [
  rect(0.16, 0.16, 3.68, 0.44),
  ...repeatDots(3, 0.38, 0.38),
  rect(0.25, 0.82, 1, 1.86),
  ...textLines(1.52, 1, 2, [1, 0.7, 0.9, 0.56], 0.34),
];
const browser = code(
  'Browser',
  'the floating window scrolls upward',
  [
    tray(0, 0, 0, 5, 2),
    panel(0, 0.18, 0, 4, 3, 0.3, browserFace),
    panel(0.4, 0.57, 0.25, 1.35, 0.36, 0.2, [], 'accent'),
  ],
  [0, 0.83, 0],
  'web window'
);
export function spark(x: number, y: number, z: number, r: number, role: Role = 'accent') {
  return cut(
    x,
    y,
    z,
    [
      [0, 1],
      [0.23, 0.27],
      [1, 0],
      [0.23, -0.27],
      [0, -1],
      [-0.23, -0.27],
      [-1, 0],
      [-0.23, 0.27],
    ].map(([a, b]) => [a * r, b * r]),
    0.18,
    role
  );
}
const globe = [
  drum(0, 0, 0, 0.94, 0.22, 'detail'),
  drum(0, 0.22, 0, 0.67, 0.13),
  drum(0, 0.35, 0, 0.15, 0.58),
  ...[
    disc(0, 2.44, -0.22, 1.45, 0.44, 'body', [
      ...[-0.55, 0, 0.55].map(k => line(arc(0, 0, 1.44, -90, 90).map(([x, y]) => [1.45 + k * x, 1.45 + y]))),
      ...[-0.72, 0, 0.72].map(y => {
        const dx = Math.sqrt(1.44 ** 2 - y ** 2);
        return line([[1.45 - dx, 1.45 + y], [1.45 + dx, 1.45 + y]]);
      }),
    ]),
    arch(0, 2.44, -0.09, 1.74, 0.12, 0.18, 'accent', 90, 270),
    ...[0.7, 3.89].map(y => drum(0, y, 0, 0.085, 0.29, 'detail')),
  ].map(p => tilt(p, 'y', 28, 0, 2.44, 0)),
];
const plug = [
  panel(0, 0, 0, 1.6, 1.4, 1.4, [rect(0.13, 0.14, 1.34, 1.12, 'body', 0.23)], 'face', 0.28),
  ...[-0.38, 0.38].map((x) => disc(x, 0.7, 0.7, 0.12, 0.96, 'accent')),
  disc(0, 0.7, -1.14, 0.32, 0.44, 'detail'),
  disc(0, 0.7, -1.64, 0.18, 0.5, 'ink'),
];
const cubes = repeat(4, (i) =>
  node((i % 2) * 1.6 - 0.8, Math.floor(i / 2) * 1.6 - 0.8, i === 3 ? 'accent' : 'body', 0.18)
);
export const web = [
  browser,
  anatomy(browser, [
    panel(-1.06, 0.79, 0.3, 0.81, 1.72, 0.18, [...textLines(0.1, 0.3, 0.6, [1, 0.83, 0.7], 0.32)], 'detail'),
  ]),
  code(
    'Rocket',
    'the rocket clears the launch pad',
    [
      tray(0, 0, 0, 3, 3),
      ...[
        drum(0, 0.66, 0, 0.83, 2.5),
        drum(0, 3.16, 0, 0.83, 1.58, 'accent', 0.04),
        disc(0, 2.31, 0.74, 0.36, 0.14, 'ink', [dot(0.36, 0.36, 0.22, 'face')]),
        drum(0, 0.41, 0, 0.63, 0.25, 'detail', 0.44),
        ...[-1, 1].map((s) =>
          cut(
            0,
            0.28,
            -0.12,
            [
              [s * 0.82, 0.46],
              [s * 1.45, 0],
              [s * 1.3, 1.1],
              [s * 0.82, 1.9],
            ],
            0.24,
            'accent'
          )
        ),
      ].map(moving),
    ],
    [0, 1.1, 0],
    'launch ship'
  ),
  code(
    'Agents platform',
    'the orchestration hub rises',
    [
      tray(0, 0, 0, 5.6, 5.6),
      ...disks(0, 0, 3),
      ...repeat(4, (i) => node(i % 2 ? 2 : -2, i < 2 ? 2 : -2, 'face', 0.18)),
    ],
    [0, 0.55, 0],
    'automation distributed'
  ),
  code(
    'Agents',
    'the selected agent rises',
    [
      tray(0, 0, 0, 3.75, 3.75),
      ...cubes,
      ...cubes.map((_, i) =>
        tray(
          (i % 2) * 1.6 - 0.8,
          1.18,
          Math.floor(i / 2) * 1.6 - 0.8,
          1,
          1,
          [dot(0.5, 0.5, 0.19)],
          i === 3 ? 'accent' : 'face'
        )
      ),
    ],
    [0, 0.74, 0],
    'team automation'
  ),
  code(
    'Webhook',
    'a notification drops into the queue',
    [
      panel(0, 1.45, -0.65, 4, 1.75, 0.34, [...textLines(0.36, 0.37, 3, [0.8, 1, 0.5], 0.4)]),
      ...repeat(3, (i) => node((i - 1) * 1.35, 0.58)),
      orb(0, 2.25, 0.58, 0.28, 'accent'),
    ],
    [0, -0.96, 0],
    'callback event'
  ),
  code(
    'Edge network',
    'the orbital relay circles the globe',
    [
      ...globe,
      ...repeat(3, (i) => moving(orb(Math.cos(i * 2.1) * 2.25, 2.44, Math.sin(i * 2.1) * 2.25, 0.21, 'accent'))),
    ],
    spin('y', 0, 1.98, 0),
    'world cdn'
  ),
  code(
    'Load balancer',
    'the distributor selects a lane',
    [
      tray(0, 0, 0, 6, 3.4),
      ...channels,
      ...repeat(3, (i) => node(2, i - 1, 'body', 0.33)),
      node(-2, 0, 'accent', 0.33),
    ],
    [0, 0, 1],
    'traffic routing'
  ),
  code(
    'Integrations',
    'the centre connector lifts',
    [
      ...repeat(6, (i) =>
        drum(1.68 * Math.cos((i * Math.PI) / 3), 0, 1.68 * Math.sin((i * Math.PI) / 3), 0.81, 0.55, 'face')
      ),
      cut(0, 0.55, 0, gearProfile(8, 1, 0.7), 0.56, 'accent', 'y'),
    ],
    [0, 0.75, 0],
    'apps plugins'
  ),
  code(
    'API connection',
    'the plug seats in the port',
    [
      panel(0, -0.24, 0, 2.75, 2, 2, [rect(0.41, 0.33, 1.93, 1.4, 'ink')]),
      ...plug.map((p) => moving({ ...p, rot: [{ axis: 'y' as const, deg: 180, pivot: [0, 0, 1.65] as Vec3 }] })),
    ],
    [0, 0, -0.64],
    'plug connector'
  ),
  code(
    'API link',
    'the signal follows the cable',
    [
      node(-1.44, 0),
      node(1.44, 0),
      arch(0, 0.48, 0.5, 1.51, 0.16, 0.27, 'ink', 180, 360),
      orb(-1.43, 0.48, 0.81, 0.24, 'accent'),
    ],
    turn('z', 180, 0, 0.48, 0.67),
    'connection wire'
  ),
  author('code', 'scene', 'lying')(
    'Gradual rollout',
    'the release slider advances',
    [
      tray(0, 0, 0, 6, 1.8, [rect(0.45, 0.53, 5.1, 0.34, 'detail'), slots(0.55, 1.13, 17, 0.3, 0.33)]),
      box(-2.12, 0.18, -0.2, 0.71, 0.46, 0.78, 'accent', 0.12),
    ],
    [3.55, 0, 0],
    'deployment slider'
  ),
  author('code', 'icon', 'lying')(
    'Code',
    'the slash lifts between brackets',
    [
      tray(0, 0, 0, 3.8, 2.8, [
        line(
          [
            [1, 0.64],
            [0.39, 1.4],
            [1, 2.16],
          ],
          1.6
        ),
        line(
          [
            [2.8, 0.64],
            [3.41, 1.4],
            [2.8, 2.16],
          ],
          1.6
        ),
      ]),
      tilt(box(0, 0.18, 0, 0.19, 0.17, 2.1, 'accent'), 'y', -23, 0, 0.18, 0),
    ],
    [0, 0.46, 0],
    'html syntax'
  ),
  glyph(
    'Branch',
    'a new branch splits off',
    [
      node(0, 0),
      node(1.6, 0, 'accent'),
      node(0, 1.6),
      box(0.8, 0.37, 0, 0.6, 0.13, 0.13),
      box(0, 0.37, 0.8, 0.13, 0.13, 0.6),
    ],
    [0.4, 0.36, 0],
    'git fork'
  ),
  glyph(
    'Browser',
    'a tab slides along the bar',
    [panel(0, 0, 0, 4, 3, 0.37, browserFace), panel(0.72, 2.46, 0.24, 0.88, 0.3, 0.11, [], 'accent')],
    [-0.84, 0, 0],
    'website'
  ),
  glyph('Globe', 'the globe turns', globe.map((p, i) => i >= 3 ? moving(p) : p), turn('y', -36, 0, 2.44, 0), 'world earth'),
  glyph(
    'Puzzle',
    'the piece twists into place',
    [
      cut(
        0,
        0,
        0,
        [
          [0, 0],
          [2, 0],
          [2, 0.68],
          ...arc(2.28, 1, 0.42, -132, 132),
          [2, 2],
          [1.32, 2],
          ...arc(1, 2.28, 0.42, -42, 222),
          [0, 2],
          [0, 1.36],
          ...arc(0.2, 1, 0.4, 120, -120),
        ],
        0.52,
        'accent'
      ),
    ],
    turn('z', -19, 1, 1, 0),
    'extension plugin'
  ),
  glyph('Plug', 'the plug tilts', plug.map(moving), turn('x', 26, 0, 0.7, 0), 'connector power'),
  glyph(
    'Flask',
    'a bubble rises',
    [
      drum(0, 0, 0, 1.3, 1.62, 'body', 0.48),
      drum(0, 1.62, 0, 0.48, 0.91),
      { ...drum(0, 2.53, 0, 0.62, 0.19, 'detail'), decals: { top: [dot(0.62, 0.62, 0.39)] } },
      orb(0, 2.94, 0, 0.26, 'accent'),
    ],
    [0.2, 0.54, 0],
    'lab experiment'
  ),
];
