import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLines } from '../src/infrastructure/io/parser.js';
import { writeOutput } from '../src/infrastructure/io/writer.js';
import { Simulator } from '../src/application/services/simulator.js';

test('sample from statement', () => {
  const lines = [
    'C - 3 - 4',
    'M - 1 - 0',
    'M - 2 - 1',
    'T - 0 - 3 - 2',
    'T - 1 - 3 - 3',
    'A - Lara - 1 - 1 - S - AADADAGGA',
  ];
  const { map, mountains, treasures, adventurers } = parseLines(lines);
  new Simulator(map, adventurers).run();
  const out = writeOutput(map, mountains, treasures, adventurers);
  assert.ok(out.includes('C - 3 - 4'));
  assert.ok(out.includes('M - 1 - 0'));
  assert.ok(out.includes('M - 2 - 1'));
  assert.ok(out.some(s => s.startsWith('A - Lara - 0 - 3 - S - 3')));
  assert.ok(out.some(s => s.startsWith('T - 1 - 3 - 2')));
});

test('conflicts: cannot step into a cell currently occupied by someone else', () => {
  const lines = [
    'C - 2 - 1',
    'A - A1 - 0 - 0 - E - A',
    'A - A2 - 1 - 0 - O - A',
  ];
  const { map, adventurers } = parseLines(lines);
  new Simulator(map, adventurers).run();
  assert.deepEqual(adventurers[0].position, [0,0]);
  assert.deepEqual(adventurers[1].position, [1,0]);
});

test('picks one treasure per *each* entrance onto the cell', () => {
  const lines = [
    'C - 3 - 1',
    'T - 1 - 0 - 2',
    // Parcours : A -> (1,0) +1 ; DD -> demi-tour vers O ; A -> (0,0) ; DD -> revient vers E ; A -> (1,0) +1
    "A - Indy - 0 - 0 - E - ADDADDA",
  ];
  const { map, adventurers } = parseLines(lines);
  new Simulator(map, adventurers).run();
  assert.equal(adventurers[0].collected, 2);
  assert.equal(map.get([1,0]).treasureCount, 0);
});
