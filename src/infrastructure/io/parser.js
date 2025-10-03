import { MapGrid, Adventurer, Orientation } from '../../domain/models.js';

export function parseLines(lines) {
  let width = -1, height = -1;
  const mountains = [];
  const treasures = new Map();
  const adventurers = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split('-').map(s => s.trim());
    const tag = parts[0];
    if (tag === 'C') {
      width = parseInt(parts[1], 10);
      height = parseInt(parts[2], 10);
    } else if (tag === 'M') {
      mountains.push([parseInt(parts[1], 10), parseInt(parts[2], 10)]);
    } else if (tag === 'T') {
      const key = `${parseInt(parts[1],10)},${parseInt(parts[2],10)}`;
      treasures.set(key, parseInt(parts[3], 10));
    } else if (tag === 'A') {
      const name = parts[1];
      const x = parseInt(parts[2], 10);
      const y = parseInt(parts[3], 10);
      const orientation = parts[4];
      const moves = parts[5].split('');
      adventurers.push(new Adventurer({ name, position: [x, y], orientation, moves }));
    } else {
      throw new Error(`Unknown line type: ${tag}`);
    }
  }

  if (width < 0 || height < 0) throw new Error('Map dimensions not defined');
  const map = new MapGrid(width, height);

  for (const [x, y] of mountains) {
    if (!map.inBounds([x, y])) throw new Error(`Mountain out of bounds: ${x},${y}`);
    map.setMountain([x, y]);
  }
  for (const [key, n] of treasures.entries()) {
    const [x, y] = key.split(',').map(Number);
    if (!map.inBounds([x, y])) throw new Error(`Treasure out of bounds: ${x},${y}`);
    map.addTreasures([x, y], n);
  }

  const occupied = new Set();
  for (const a of adventurers) {
    const k = a.position.join(',');
    if (!map.inBounds(a.position)) throw new Error(`Adventurer ${a.name} out of bounds at ${k}`);
    if (map.get(a.position).is_mountain) {}
    if (map.get(a.position).isMountain) throw new Error(`Adventurer ${a.name} on a mountain at ${k}`);
    if (occupied.has(k)) throw new Error(`Two adventurers cannot start on ${k}`);
    occupied.add(k);
  }

  const treasureObj = {};
  for (const [key, n] of treasures.entries()) treasureObj[key] = n;

  return { map, mountains, treasures: treasureObj, adventurers };
}