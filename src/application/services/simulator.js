import { forward, turnLeft, turnRight } from '../../domain/models.js';

export class Simulator {
  constructor(map, adventurers) {
    this.map = map;
    this.adventurers = adventurers;
  }

  run() {
    const anyHasMoves = () => this.adventurers.some(a => a.hasNext());
    while (anyHasMoves()) {
      const occupied = new Map(this.adventurers.map(a => [a, a.position]));
      for (const a of this.adventurers) {
        if (!a.hasNext()) continue;
        const instr = a.peek();
        if (instr === 'A') {
          a.consume();
          const target = forward(a.position, a.orientation);
          if (!this.map.inBounds(target)) continue;
          const cell = this.map.get(target);
          const targetKey = target.join(',');
          const occValues = Array.from(occupied.values()).map(p => p.join(','));
          if (cell.isMountain || occValues.includes(targetKey)) continue;
          occupied.set(a, target);
          a.position = target;
          if (cell.treasureCount > 0) {
            cell.treasureCount -= 1;
            a.collected += 1;
          }
        } else if (instr === 'G') {
          a.consume();
          a.orientation = turnLeft(a.orientation);
        } else if (instr === 'D') {
          a.consume();
          a.orientation = turnRight(a.orientation);
        } else {
          a.consume();
        }
      }
    }
  }
}