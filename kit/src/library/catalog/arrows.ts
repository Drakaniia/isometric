import { author, cut, arc, moving, spin } from './parts.js';
import type { Point, Vec3 } from './parts.js';

const icon = author('arrows', 'icon');
function arrow(name: string, axis: 'x' | 'y' | 'z', sign: number, both = false) {
  const head: Point[] = [
    [0.81, -1.19],
    [2.28, 0],
    [0.81, 1.19],
  ];
  const tail: Point[] = both
    ? [
        [-0.81, 1.19],
        [-2.28, 0],
        [-0.81, -1.19],
      ]
    : [
        [-2.21, 0.38],
        [-2.21, -0.38],
      ];
  const outline: Point[] = [[0.81, -0.38], ...head, [0.81, 0.38], [-0.81, 0.38], ...tail, [-0.81, -0.38]];
  const path: Point[] = outline.map(([u, v]) => (axis === 'x' ? [sign * u, v] : [v, sign * u]));
  const delta: Vec3 = [0, 0, 0];
  delta[axis === 'x' ? 0 : axis === 'y' ? 1 : 2] = sign * 0.69;
  return icon(
    (both ? 'Arrows ' : 'Arrow ') + name,
    'the arrow slides ' + name.toLowerCase(),
    [cut(0, axis === 'y' ? 2.28 : 0, 0, path, 0.51, 'accent', axis === 'y' ? 'z' : 'y')],
    delta,
    both ? 'bidirectional' : 'direction'
  );
}
const loop: Point[] = [
  ...arc(0, 0, 2, 18, 160),
  [-2.41, 0.91],
  [-1.93, -0.52],
  [-0.61, 0.43],
  ...arc(0, 0, 1.28, 160, 18),
];
export const arrows = [
  arrow('Up', 'y', 1),
  arrow('Up Right', 'z', -1),
  arrow('Down Right', 'x', 1),
  arrow('Down', 'y', -1),
  arrow('Down Left', 'z', 1),
  arrow('Up Left', 'x', -1),
  arrow('Down Right', 'x', 1, true),
  arrow('Down Left', 'z', 1, true),
  icon(
    'Sync',
    'the arrows chase each other',
    [
      cut(0, 0, 0, loop, 0.43, 'accent', 'y'),
      cut(
        0,
        0,
        0,
        loop.map(([x, z]) => [-x, -z]),
        0.43,
        'body',
        'y'
      ),
    ].map(moving),
    spin('y', 0, 0, 0),
    'refresh reload'
  ),
];
