import fs from 'node:fs';
import path from 'node:path';
import { parseLines } from '../../infrastructure/io/parser.js';
import { writeOutput } from '../../infrastructure/io/writer.js';
import { Simulator } from '../../application/services/simulator.js';

function main(argv = process.argv.slice(2)) {
  if (argv.length === 0) {
    console.log('Usage: node src/interfaces/controllers/cli.js <input-file> [<output-file>]');
    process.exit(1);
  }
  const inPath = path.resolve(argv[0]);
  const outPath = argv[1] ? path.resolve(argv[1]) : path.resolve(path.dirname(inPath), 'output.txt');

  const lines = fs.readFileSync(inPath, 'utf-8').split(/\r?\n/);
  const { map, mountains, treasures, adventurers } = parseLines(lines);
  const sim = new Simulator(map, adventurers);
  sim.run();
  const outLines = writeOutput(map, mountains, treasures, adventurers);
  fs.writeFileSync(outPath, outLines.join('\n'), 'utf-8');
  console.log('Simulation done. Output written to:', outPath);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export default main;