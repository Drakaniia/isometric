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
  tilt,
  moving,
  repeat,
  turn,
  link,
  dot,
  rect,
  line,
  grid,
  slots,
  textLines,
} from './parts.js';
import type { Role } from './parts.js';

const flatScene = author('files', 'scene', 'lying');
const scene = author('files'),
  icon = author('files', 'icon');
export const paper = textLines(0.28, 0.43, 1.86, [0.62, 1, 0.9, 1, 0.54], 0.38);
export const page = (z = 0) => panel(0, 0, z, 2.5, 3.15, 0.22, [...paper, rect(0.28, 2.53, 0.68, 0.24, 'accent')]);
export const sheet = (x: number, y: number, z: number) => tray(x, y, z, 2.5, 3.15, paper, 'body', 0.08);
const walls = [
  tray(0, 0, 0, 3, 3),
  ...[-1.39, 1.39].flatMap((a) => [box(a, 0.18, 0, 0.22, 1.66, 3), box(0, 0.18, a, 2.56, 1.66, 0.22)]),
];
const crate = scene(
  'Crate',
  'the lid slides back',
  [...walls, tray(0, 1.84, 0, 3.12, 3.12, [slots(0.4, 0.3, 6, 0.46, 2.52)], 'accent')],
  [0, 0.68, -0.6],
  'box storage'
);
const filing = (folders: boolean) =>
  scene(
    folders ? 'Folders' : 'Index cards',
    folders ? 'a tabbed folder rises' : 'a card slides up',
    [
      tray(0, 0, 0, 4, 3.8),
      box(0, 0.18, 1.68, 4, 0.94, 0.24),
      ...repeat(5, (i) => {
        const z = i * 0.63 - 1.45;
        return [
          panel(
            0,
            0.18,
            z,
            3.6,
            1.74,
            0.18,
            folders ? [] : textLines(0.21, 0.25, 2.6, [0.4, 1, 0.9], 0.29),
            i === 2 ? 'accent' : 'body'
          ),
          panel(0.58 * i - 1.16, 1.8, z, 0.68, folders ? 0.47 : 0.26, 0.18, [], i === 2 ? 'accent' : 'face'),
        ];
      }),
    ],
    [0, 1, 0],
    'organizer archive'
  );
export function desk() {
  return [
    tray(0, 2, 0, 5.6, 2.84, [], 'body', 0.28),
    ...[-2.31, 2.31].map((x) => box(x, 0, 0, 0.26, 2, 2.2, 'face')),
  ];
}
export const monitor = [
  tray(0, 0, 0, 1.67, 1.17),
  box(0, 0.18, 0, 0.37, 0.81, 0.34, 'detail'),
  panel(0, 0.99, 0, 3.8, 2.49, 0.41, [
    rect(0.19, 0.2, 3.42, 1.91), dot(1.9, 2.3, 0.07),
    rect(0.35, 0.37, 0.7, 1.56, 'detail'), ...textLines(1.25, 0.5, 2, [1, 0.65, 0.82], 0.27),
  ]),
];
const drawer = (y: number, role: Role = 'body') =>
  panel(
    0,
    y,
    0,
    2,
    1,
    2.36,
    [
      rect(0.5, 0.26, 1, 0.33, 'face'),
      line(
        [
          [0.77, 0.74],
          [1.23, 0.74],
        ],
        2
      ),
    ],
    role
  );
export const files = [
  filing(true),
  filing(false),
  crate,
  anatomy({
    ...crate,
    parts: [
      ...walls,
      moving(tilt(tray(0, 1.84, 0, 3, 3, [rect(0.25, 0.28, 2.5, 2.46)], 'accent'), 'x', -53, 0, 1.84, -1.5)),
    ],
  }),
  flatScene(
    'Open book',
    'the page turns',
    [
      tray(0, 0, 0, 5.55, 3.6, [], 'accent'),
      ...[-1.3, 1.3].map((x) => box(x, 0.18, 0, 2.58, 0.32, 3.23, 'body', 0.08)),
      tray(-1.28, 0.5, 0, 2.5, 3.15, [rect(0.28, 0.37, 1.92, 1.17, 'detail'), ...textLines(0.28, 1.87, 1.92, [1, 0.74, 0.9], 0.34)], 'body', 0.08),
      moving(sheet(1.28, 0.5, 0)),
    ],
    turn('z', 146, 0, 0.5, 0),
    'read manual'
  ),
  scene(
    'School desk',
    'the seat pulls out',
    [
      ...desk(),
      tray(0, 1, 1.92, 2.09, 1.77, [], 'accent'),
      ...[-0.76, 0.76].map((x) => box(x, 0, 1.92, 0.18, 1, 1.43, 'accent')),
      panel(0, 1.18, 2.76, 2.1, 1.38, 0.18, [], 'accent'),
    ],
    [0, 0, 0.89],
    'student chair'
  ),
  flatScene(
    'Certificate',
    'the seal lifts',
    [
      sheet(0, 0, 0),
      drum(0.4, 0.08, 0.81, 0.47, 0.21, 'accent'),
      ...[-0.2, 0.2].map((x) => box(0.4 + x, 0.08, 1.25, 0.21, 0.06, 0.67, 'detail')),
    ],
    [0, 0.4, 0],
    'award diploma'
  ),
  scene(
    'Contract',
    'the stamp comes down',
    [
      sheet(0, 0, 0),
      tray(0, -0.14, 0, 2.75, 3.38, [], 'face', 0.14),
      drum(0, 0.52, 0.87, 0.46, 0.21, 'accent'),
      drum(0, 0.73, 0.87, 0.18, 0.52, 'accent'),
      orb(0, 1.28, 0.87, 0.27, 'accent'),
      drum(1.67, 0, 0, 0.13, 2.9, 'ink'),
    ],
    [0, -0.44, 0],
    'document sign'
  ),
  scene(
    'Filing cabinet',
    'the middle drawer opens',
    [box(0, 0, -0.24, 2.33, 3.59, 2.36, 'detail', 0.1), drawer(0.14), drawer(1.28, 'accent'), drawer(2.42)],
    [0, 0, 1.37],
    'archive'
  ),
  scene(
    'Typewriter',
    'the typed sheet advances',
    [
      tray(0, 0, 0, 4.15, 3.25, [...grid(0.36, 1.35, 9, 3, 0.31, 0.3, 0.08, { r: 0.14, stroke: true }), rect(0.91, 2.62, 2.33, 0.29, 'detail')], 'body', 0.64),
      panel(0, 0.64, -0.91, 4.3, 0.72, 0.83, [rect(0.28, 0.25, 3.74, 0.2, 'ink')]),
      panel(0, 1.36, -0.95, 2.5, 1.68, 0.09, textLines(0.23, 0.22, 2, [1, 0.6, 0.84], 0.27), 'accent'),
    ],
    [0, 0.58, 0],
    'keyboard vintage'
  ),
  scene(
    'Paper shredder',
    'the page feeds into the slot',
    [
      panel(0, 0, 0, 3, 2.55, 1.9, [rect(0.32, 0.32, 2.36, 1.94, 'detail'), slots(0.65, 0.63, 9, 0.2, 1.28)]),
      tray(0, 2.55, 0, 3.34, 2.2, [rect(0.28, 0.88, 2.78, 0.29, 'ink')], 'body', 0.57),
      panel(0, 3.12, 0, 2.4, 2.03, 0.1, paper.slice(0, 4), 'accent'),
    ],
    [0, -1.47, 0],
    'destroy privacy'
  ),
  scene(
    'Desk lamp',
    'the shade pivots',
    [
      drum(0, 0, 0, 0.95, 0.34),
      link(0, 0.34, 0, -0.63, 2.31, 0.27),
      link(-0.63, 2.31, 0, 1.5, 3, 0.24),
      disc(-0.63, 2.31, -0.2, 0.26, 0.4, 'detail'),
      moving(drum(1.5, 2, 0, 0.91, 1, 'accent', 0.35)),
      moving(orb(1.5, 2, 0, 0.3)),
    ],
    turn('z', 28, 1.5, 3, 0),
    'light'
  ),
  scene(
    'Workspace',
    'the display wakes up',
    [
      ...desk(),
      panel(0, 2.28, -0.47, 3.36, 2.05, 0.56, [rect(0.2, 0.17, 2.96, 1.65, 'ink'), ...textLines(0.46, 0.43, 2.36, [0.67, 0.84, 0.5], 0.24, 0.08, 'face')]),
      panel(0, 2.78, -0.14, 1.55, 0.23, 0.09, [], 'accent'),
      tray(0, 2.28, 0.81, 2.64, 0.84, grid(0.11, 0.09, 8, 2, 0.26, 0.28, 0.05)),
      { ...drum(2, 2.28, 0.5, 0.39, 0.73), decals: { top: [dot(0.39, 0.39, 0.31)] } },
    ],
    [0, 0.52, 0],
    'office desk'
  ),
  flatScene(
    'Drop zone',
    'the arrow descends toward the target',
    [
      tray(0, 0, 0, 4, 4, [dot(2, 2, 1.55, 'body'), dot(2, 2, 1, 'detail'), dot(2, 2, 0.48, 'ink')]),
      cut(
        0,
        1.16,
        0,
        [
          [0, 0],
          [1.2, 1.25],
          [0.43, 1.25],
          [0.43, 2.65],
          [-0.43, 2.65],
          [-0.43, 1.25],
          [-1.2, 1.25],
        ],
        0.25,
        'accent'
      ),
    ],
    [0, -0.8, 0],
    'upload download'
  ),
  flatScene(
    'Floppy disks',
    'the top disk pivots',
    repeat(3, (i) =>
      tilt(
        tray(
          0,
          i * 0.3,
          0,
          3,
          3,
          [
            rect(0.62, 0, 1.7, 0.88, 'ink'),
            rect(0.36, 1.26, 2.24, 1.6),
            ...textLines(0.56, 1.58, 1.8, [0.8, 1, 0.48]),
          ],
          i === 2 ? 'accent' : 'body',
          0.3
        ),
        'y',
        i * 12,
        0,
        0,
        0
      )
    ),
    turn('y', -24, 0, 0, 0),
    'save media'
  ),
  icon('File', 'the document tilts', [moving(page())], turn('x', -18, 0, 0, 0), 'document'),
  icon('Files', 'the front sheet slides aside', [page(-0.55), moving(page(0.46))], [0.67, 0, 0], 'pages'),
  icon(
    'Crate',
    'the stored block rises',
    [...walls, box(0, 0.18, 0, 1.75, 1.8, 1.75, 'accent', 0.08)],
    [0, 0.9, 0],
    'box'
  ),
  icon(
    'Books',
    'the last volume leans out',
    repeat(3, (i) =>
      tilt(
        panel(0.69 * i, 0, 0, 0.6, 2.79, 1.65, [rect(0.08, 0.42, 0.44, 0.21)], i === 2 ? 'accent' : 'body'),
        'z',
        i === 2 ? -12 : 0,
        1.68,
        0,
        0
      )
    ),
    turn('z', -17, 1.68, 0, 0),
    'library'
  ),
  icon(
    'Graduation cap',
    'the tassel swings',
    [
      drum(0, 0, 0, 1.12, 1),
      tray(0, 1, 0, 3.36, 3.36, [
        line([
          [1.68, 1.68],
          [0, 3.36],
        ]),
      ]),
      drum(-1.64, 0.21, 1.68, 0.06, 0.93, 'accent'),
      drum(-1.64, 0, 1.68, 0.2, 0.34, 'accent', 0.06),
    ],
    turn('x', -39, -1.64, 1.14, 1.68),
    'education degree'
  ),
  icon(
    'Clipboard',
    'the clip releases',
    [page(), panel(0, 2.77, 0.18, 1.23, 0.68, 0.27, [dot(0.62, 0.26, 0.11, 'body')], 'accent')],
    [0, 0.27, 0.18],
    'checklist'
  ),
];
