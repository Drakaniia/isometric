import test from 'node:test';
import assert from 'node:assert/strict';
import { library, modelSolids, placeSolids, stableBounds, byId, render } from '../../kit/dist/index.js';

test('the motion envelope stays centred on the resting artwork', () => {
  for (const d of library) {
    const still = { ...d, motion: undefined };
    const opts = { plinth: false };
    const rest = stableBounds(still, opts);
    const frame = stableBounds(d, opts);
    for (const axis of [0, 1]) {
      const before = rest[axis] - frame[axis];
      const after = frame[axis + 2] - rest[axis + 2];
      assert.ok(before >= 0 && after >= 0 && Math.abs(before - after) < 1e-6, d.id);
    }
  }
});

function extent(mark) {
  switch (mark.t) {
    case 'line': return mark.pts;
    case 'segs': return mark.segs.flatMap(([a, b, c, d]) => [[a, b], [c, d]]);
    case 'circle': return [[mark.cx - mark.r, mark.cy - mark.r], [mark.cx + mark.r, mark.cy + mark.r]];
    case 'text': return [[mark.x, mark.y]];
    default: return [[mark.x, mark.y], [mark.x + mark.w, mark.y + (mark.h ?? 0.1)]];
  }
}

test('catalog markings fit their host face frames', () => {
  for (const d of library) for (const solid of modelSolids(d)) {
    for (const [face, marks] of Object.entries(solid.part.decals ?? {})) {
      const frame = solid.frames[face];
      const label = d.id + '/' + solid.key + '/' + face;
      assert.ok(frame, label);
      for (const mark of marks) for (const [x, y] of extent(mark)) {
        assert.ok(x >= -1e-6 && x <= frame.w + 1e-6 && y >= -1e-6 && y <= frame.h + 1e-6,
          label + ' at ' + [x, y]);
      }
    }
  }
});

test('the top of a concave arrow covers its side walls', () => {
  const { body } = render(byId('arrow-down-right'));
  const fills = [...body.matchAll(/<path d="([^"]+)" fill="(?!none)/g)];
  // Each wall is a quad. The full arrow profile must be painted last.
  assert.ok(fills.length > 1);
  assert.ok(fills.at(-1)[1].split('L').length > 4);
});

test('flat screens and keypads keep their working surface in view', () => {
  for (const id of ['calculator', 'tablet', 'scene-map-app', 'scene-smartwatch', 'scene-mechanical-keyboard']) {
    const d = byId(id);
    assert.equal(d.pose, 'lying', id);
    for (const facing of ['left', 'right']) for (const pose of ['lying', 'standing']) {
      const [base] = placeSolids(d, { pose, facing }).solids;
      const [x, y, z] = base.frames.top.n;
      assert.ok(pose === 'lying' ? y > 0.99 : Math.max(x, z) > 0.99, id);
    }
  }
});
