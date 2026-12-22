import test from 'node:test';
import assert from 'node:assert/strict';
import { library, byId, render, toTsx } from '../../kit/dist/index.js';

const icons = ['cube', 'stack', 'plane', 'steps', 'disc', 'cluster', 'cubes'];
const scenes = ['layers', 'blocks', 'cards', 'grid'];
const shapes = [...icons, ...scenes, ...scenes.map(id => id + '-anatomy')];

test('Shapes have independent links, distinct silhouettes and moving parts', () => {
  const stills = new Set();
  for (const id of shapes) {
    const drawing = byId(id);
    assert.equal(library.filter(d => d.id === id).length, 1, id);
    assert.equal(drawing.category, 'shapes');
    assert.equal(drawing.kind, icons.includes(id) ? 'icon' : 'scene');
    const rest = render(drawing);
    stills.add(rest.body);
    assert.equal(rest.plinth, id.endsWith('-anatomy'), id);
    assert.equal(render(drawing, { plinth: false }).plinth, false);
    for (const track of drawing.motion.tracks) assert.ok(drawing.parts.some(p => p.group === track.group), id);
    const peak = render(drawing, { phase: 0.5 });
    assert.notEqual(peak.body, rest.body, id);
    assert.deepEqual(peak.viewBox, rest.viewBox, id);
    assert.equal(render(drawing, { phase: 1 }).body, rest.body, id);
  }
  assert.equal(stills.size, shapes.length);
});

test('static React exports preserve framing and leave the kit animation API available', () => {
  const d = byId('layers-anatomy');
  const animated = toTsx(d);
  const still = toTsx(d, { staticOnly: true });
  assert.match(animated, /@keyframes/);
  assert.doesNotMatch(still, /@keyframes|iso-f\d|animate\?|data-animate|tabIndex/);
  assert.equal(still.match(/viewBox="[^"]+"/)[0], animated.match(/viewBox="[^"]+"/)[0]);
});
