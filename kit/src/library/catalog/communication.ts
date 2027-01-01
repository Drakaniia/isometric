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
  tilt,
  moving,
  repeat,
  turn,
  link,
  dot,
  rect,
  line,
  plus,
  slots,
  textLines,
  tickRing,
} from './parts.js';
import type { Part, Decal, Role } from './parts.js';

const scene = author('communication'),
  icon = author('communication', 'icon');
const people = author('people'),
  person = author('people', 'icon');
const marks: Record<string, Decal[]> = {
  plus: [plus(0.8, 0.8, 0.5, 'ink')],
  minus: [rect(0.29, 0.71, 1.02, 0.18, 'ink')],
  check: [
    line(
      [
        [0.31, 0.8],
        [0.65, 1.13],
        [1.3, 0.45],
      ],
      2.6
    ),
  ],
  x: [
    line(
      [
        [0.4, 0.4],
        [1.2, 1.2],
      ],
      2.3
    ),
    line(
      [
        [1.2, 0.4],
        [0.4, 1.2],
      ],
      2.3
    ),
  ],
  exclamation: [rect(0.71, 0.29, 0.18, 0.67, 'ink'), dot(0.8, 1.22, 0.09)],
  question: [
    line(
      [
        [0.47, 0.57],
        [0.55, 0.38],
        [0.84, 0.31],
        [1.1, 0.42],
        [1.14, 0.61],
        [0.8, 0.88],
        [0.8, 0.98],
      ],
      2.1
    ),
    dot(0.8, 1.26, 0.08),
  ],
};
const bell = [
  orb(0, 0.39, 0, 0.36, 'accent'),
  drum(0, 0.52, 0, 1.32, 0.39),
  drum(0, 0.91, 0, 1.32, 0.53, 'body', 0.96),
  drum(0, 1.44, 0, 0.96, 0.55),
  drum(0, 1.99, 0, 0.96, 0.58, 'body', 0.71),
  drum(0, 2.57, 0, 0.71, 0.32, 'body', 0.28),
  orb(0, 2.99, 0, 0.21, 'accent'),
];
export function bust(x: number, y: number, z: number, role: Role = 'body') {
  return [cut(x, y, z, arc(0, 0, 1.2, 0, 180), 0.48, role), disc(x, y + 2.11, z, 0.67, 0.48, 'accent')];
}
function variants(name: 'Bell' | 'User', base: Part[]) {
  const make = name === 'User' ? person : icon;
  return [
    ...Object.entries(marks).map(([key, sign]) =>
      make(
        name + ' ' + key,
        'the ' + key + ' badge pops up',
        [...base, moving(disc(2.23, 2.52, 0.14, 0.8, 0.34, 'accent', sign))],
        [0, 0.42, 0],
        key
      )
    ),
    make(
      name + ' slash',
      'the slash sweeps across',
      [...base, moving(link(-1.48, 3.24, 1.44, 1.51, 0.16, 0.17, 'accent'))],
      [0.39, 0.38, 0],
      'off disabled'
    ),
  ];
}
const mail = scene(
  'Mail',
  'the letter slips out',
  [
    panel(0, 0, 0, 4.5, 2.71, 0.73, [
      line([
        [0.08, 0.18],
        [2.25, 1.61],
        [4.42, 0.18],
      ]),
    ]),
    panel(0, 2.71, 0, 3.27, 1.28, 0.17, textLines(0.35, 0.29, 2.4, [1, 0.78, 0.46], 0.28, 0.1, 'ink'), 'accent'),
  ],
  [0, 0.87, 0],
  'envelope letter'
);
const inbox = [
  tray(0, 0, 0, 4.7, 3.56, [], 'body'),
  ...[-2.24, 2.24].map((x) => box(x, 0.18, 0, 0.22, 1.27, 3.53)),
  box(0, 0.18, -1.63, 4.25, 1.26, 0.26),
];
const front = cut(
  0,
  0.18,
  1.53,
  [
    [-2.12, 0],
    [2.12, 0],
    [2.12, 1.26],
    [0.83, 1.26],
    [0.63, 0.75],
    [-0.63, 0.75],
    [-0.83, 1.26],
    [-2.12, 1.26],
  ],
  0.24,
  'accent'
);
const letter = (y: number) =>
  tray(
    0,
    y,
    0,
    3.52,
    2.34,
    [
      line([
        [0.08, 0.07],
        [1.76, 1.31],
        [3.44, 0.07],
      ]),
    ],
    'face',
    0.13
  );
const bubble = (x: number, y: number, z: number, role: Role = 'body') => [
  panel(x, y, z, 3.36, 1.95, 0.46, textLines(0.41, 0.48, 2.53, [1, 0.72], 0.57, 0.15, 'ink'), role, 0.57),
  cut(
    x,
    y,
    z - 0.23,
    [
      [0.56, 0.21],
      [1.28, -0.57],
      [1.28, 0.21],
    ],
    0.46,
    role
  ),
];
export const communication = [
  mail,
  anatomy(mail, [panel(0, 0.48, 0.49, 1.32, 0.54, 0.17, [slots(0.17, 0.12, 7, 0.16, 0.28, 'v', true)])]),
  scene('Inbox', 'a letter rises from the inbox', [...inbox, front, moving(letter(1.11))], [0, 1.23, 0], 'email'),
  scene('Inbox empty', 'the front lip slides open', [...inbox, front], [0, 0, 0.57], 'email'),
  scene(
    'Letter tray',
    'the top letter slides out',
    [tray(0, 0, 0, 5.24, 4.02, [], 'accent', 0.4), letter(0.4), letter(0.54), moving(letter(0.68))],
    [0.21, 0.38, 0.84],
    'post'
  ),
  scene(
    'Conversation',
    'the reply rises',
    [...bust(-2, 0, 0), ...bust(2, 0, 0), ...bubble(-2, 3.55, 0), ...bubble(2, 3.55, 0, 'accent').map(moving)],
    [0, 0.61, 0],
    'chat talk'
  ),
  scene(
    'Billboard',
    'the sign rotates on its post',
    [
      tray(0, 0, 0, 2.43, 1.93),
      box(0, 0.18, 0, 0.39, 2.72, 0.41),
      panel(
        0,
        2.9,
        0,
        6,
        2.88,
        0.76,
        [
          rect(0.29, 0.29, 5.42, 2.31), rect(0.57, 0.56, 1.93, 1.77, 'detail'),
          dot(1.94, 1.04, 0.24, 'accent'), line([[0.63, 2.12], [1.25, 1.35], [1.69, 1.91], [2, 1.64], [2.43, 2.12]]),
          ...textLines(2.89, 0.76, 2.44, [1, 0.76], 0.42, 0.15, 'ink'), rect(2.89, 1.78, 1.41, 0.39, 'accent'),
        ],
        'accent'
      ),
    ],
    turn('y', 39, 0, 2.9, 0),
    'advertising'
  ),
  scene(
    'Translation',
    'the translated card comes forward',
    [
      drum(0, 0, 0, 2.81, 0.25),
      panel(-1, 0.25, -0.55, 2.54, 2.47, 0.31, [
        line(
          [
            [0.58, 1.99],
            [1.23, 0.48],
            [1.94, 1.99],
          ],
          2
        ),
        line(
          [
            [0.84, 1.41],
            [1.66, 1.41],
          ],
          2
        ),
      ]),
      panel(
        0.93,
        0.25,
        0.57,
        2.54,
        2.47,
        0.31,
        [
          line(
            [
              [1.21, 0.36],
              [1.32, 0.6],
            ],
            2
          ),
          line(
            [
              [0.45, 0.78],
              [2.08, 0.78],
            ],
            2
          ),
          line(
            [
              [0.79, 0.8],
              [1.19, 1.51],
              [1.95, 2],
            ],
            2
          ),
          line(
            [
              [1.77, 0.8],
              [1.32, 1.52],
              [0.57, 2],
            ],
            2
          ),
        ],
        'accent'
      ),
    ],
    [0, 0.42, 0.52],
    'languages'
  ),
  icon('Chat', 'the message pops up', bubble(0, 0.57, 0, 'accent'), [0, 0.42, 0], 'message'),
  icon(
    'Phone',
    'the screen lifts',
    [
      panel(0, 0, 0, 1.86, 3.39, 0.49, [rect(0.66, 0.28, 0.54, 0.08, 'ink')]),
      panel(0, 0.36, 0.325, 1.39, 2.31, 0.16, [
          rect(0.14, 0.25, 0.86, 0.4), rect(0.4, 0.82, 0.86, 0.4, 'detail'),
          ...textLines(0.16, 1.59, 1.07, [1, 0.71], 0.23, 0.07, 'ink'),
        ], 'accent'),
    ],
    [0, 0, 0.28],
    'mobile'
  ),
  icon('Bell', 'the bell rings', bell.map(moving), turn('z', 24, 0, 3, 0), 'notification'),
  ...variants('Bell', bell),
  icon(
    'Megaphone',
    'the horn tips upward',
    [
      drum(0, 0, 0, 0.24, 1.51, 'detail'),
      ...[
        drum(0, 0.48, 0, 0.47, 1.42),
        drum(0, 1.9, 0, 0.47, 1.81, 'accent', 1.17),
        drum(0, 3.71, 0, 1.06, 0.05, 'ink'),
      ].map((p) => moving(tilt(p, 'z', -90, 0, 1.51, 0))),
    ],
    turn('z', 16, 0, 1.51, 0),
    'announce'
  ),
];
const user = bust(0, 0, 0);
const card = (y: number, z: number, role: Role = 'body') =>
  panel(
    0,
    y,
    z,
    3.51,
    2,
    0.14,
    [dot(0.57, 0.57, 0.31), ...textLines(1.14, 0.28, 1.96, [1, 0.78, 0.53], 0.24, 0.09, 'ink')],
    role
  );
export const peopleDrawings = [
  people(
    'Time clock',
    'the time card slides up',
    [
      tray(0, 0, 0, 3.48, 2.51),
      panel(0, 0.18, 0, 2.62, 4.12, 1.42, [rect(0.59, 3, 1.44, 0.44, 'ink')]),
      disc(0, 2.83, 0.71, 1, 0.23, 'face', [
        tickRing(1, 1, 0.88, 12),
        line(
          [
            [1, 0.39],
            [1, 1],
            [1.46, 1.19],
          ],
          2
        ),
      ]),
      panel(0, 4.3, 0, 1.78, 0.81, 0.18, textLines(0.23, 0.2, 1.32, [0.97, 0.64]), 'accent'),
    ],
    [0, 0.76, 0],
    'punch attendance'
  ),
  people(
    'Ballot box',
    'the ballot drops into the slot',
    [
      panel(0, 0, 0, 3.78, 2.9, 3.04, [rect(0.51, 0.51, 2.76, 1.77), ...textLines(0.89, 1, 2.02, [1, 0.74, 0.9], 0.35)]),
      tray(0, 2.9, 0, 4.09, 3.37, [rect(0.65, 1.47, 2.79, 0.43, 'ink')]),
      panel(
        0,
        3.08,
        0,
        2.11,
        1.94,
        0.14,
        [
          line(
            [
              [0.36, 0.88],
              [0.82, 1.34],
              [1.72, 0.44],
            ],
            3
          ),
        ],
        'accent'
      ),
    ],
    [0, -1.78, 0],
    'vote election'
  ),
  people(
    'User management',
    'a contact card lifts',
    [
      ...inbox,
      box(0, 0.18, 1.63, 4.25, 1.26, 0.26),
      ...repeat(4, (i) => card(1.66 - i * 0.44, i * 0.68 - 1, i === 0 ? 'accent' : 'face')),
    ],
    [0, 1.04, 0],
    'contacts directory'
  ),
  people(
    'Collaboration',
    'the shared document rises',
    [
      ...[-2.59, 2.59].map((x) => drum(x, 0, 0, 1.04, 0.27)),
      box(0, 0.09, 0, 3.41, 0.12, 0.28, 'detail'),
      drum(0, 0, 0, 1.25, 0.59),
      panel(
        0,
        0.59,
        0,
        1.61,
        2.11,
        0.25,
        textLines(0.22, 0.4, 1.12, [1, 1, 0.7, 0.85], 0.31, 0.1, 'ink'),
        'accent'
      ),
      ...[-2.59, 2.59].map((x) => orb(x, 0.85, 0, 0.58)),
    ],
    [0, 0.7, 0],
    'team share'
  ),
  person('User', 'the head nods', user, [0, -0.17, 0.16], 'account'),
  ...variants('User', user),
  person(
    'User circle',
    'the profile rises',
    [disc(0, 1.87, -0.45, 1.87, 0.45), ...bust(0, 0.56, 0).map(moving)],
    [0, 0.27, 0.17],
    'account'
  ),
  person(
    'User square',
    'the profile pops out',
    [panel(0, 0, -0.31, 3.43, 3.7, 0.62, [], 'body', 0.51), ...bust(0, 0.42, 0).map(moving)],
    [0, 0, 0.39],
    'account'
  ),
  person(
    'Hand',
    'the hand waves',
    [
      panel(0, 0, 0, 2.37, 2.14, 0.57, [], 'body', 0.71),
      ...repeat(4, (i) =>
        panel(
          i * 0.58 - 0.87,
          1.58,
          0,
          0.56,
          [1.77, 2.13, 1.87, 1.42][i],
          0.57,
          [],
          i === 0 ? 'accent' : 'body',
          0.28
        )
      ),
      link(-0.88, 0.9, 0, -1.96, 2.15, 0.58),
    ].map(moving),
    turn('z', -20, 0, 0.31, 0),
    'wave palm'
  ),
  person(
    'Users',
    'the second user steps forward',
    [...bust(-0.83, 0, 0.56), ...bust(0.83, 0, -0.79).map(moving)],
    [0, 0.32, 0.46],
    'group team'
  ),
];
