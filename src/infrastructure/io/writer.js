// src/infrastructure/io/writer.js
export function writeOutput(map, mountains, treasures, adventurers) {
  const lines = [];
  lines.push(`C - ${map.width} - ${map.height}`);
  for (const [x, y] of mountains) lines.push(`M - ${x} - ${y}`);
  for (let y = 0; y < map.height; y++) {
    for (let x = 0; x < map.width; x++) {
      const cell = map.cells[y][x];
      if (!cell.isMountain && cell.treasureCount > 0) {
        lines.push(`T - ${x} - ${y} - ${cell.treasureCount}`);
      }
    }
  }
  for (const a of adventurers) {
    const [x, y] = a.position;
    lines.push(`A - ${a.name} - ${x} - ${y} - ${a.orientation} - ${a.collected}`);
  }
  return lines;
}