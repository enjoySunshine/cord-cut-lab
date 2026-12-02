const test = require('node:test');
const assert = require('node:assert');
const { lineSplit } = require('./');

test('a midpoint splits one span into two pieces', () => {
  const line = { type: 'Feature', properties: { name: 'line' }, geometry: { type: 'LineString', coordinates: [[0, 0], [2, 0]] } };
  const pieces = lineSplit(line, { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [1, 0] } });
  assert.equal(pieces.features.length, 2);
  assert.deepEqual(pieces.features[0].geometry.coordinates[0], [0, 0]);
});
