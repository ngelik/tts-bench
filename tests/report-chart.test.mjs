import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeChartCoordinates } from '../tools/report.mjs';

test('chart validation accepts legacy subpixel precision and checks plotted data', () => {
  const svg = '<path d="M432.3952385187071 90V196"/><path d="M798.3340604423483 115H798.3340604423483"/><circle cx="798.3340604423483" cy="115"/><text x="808.3340604423483">642.75 s</text>';
  const alternate = svg.replaceAll('3483', '3486').replace('7071', '7072');
  const rounded = '<path d="M432.395239 90V196"/><path d="M798.33406 115H798.33406"/><circle cx="798.33406" cy="115"/><text x="808.33406">642.75 s</text>';
  assert.equal(normalizeChartCoordinates(svg), rounded);
  assert.equal(normalizeChartCoordinates(alternate), rounded);
  assert.equal(normalizeChartCoordinates(rounded), rounded);
  assert.notEqual(normalizeChartCoordinates(svg.replace('642.75 s','642.76 s')), rounded);
  assert.notEqual(normalizeChartCoordinates(svg.replace('M432.','M431.')), rounded);
  assert.notEqual(normalizeChartCoordinates(svg.replace('90V196','91V196')), rounded);
});
