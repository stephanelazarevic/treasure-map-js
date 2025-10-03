export const Orientation = Object.freeze({ N: 'N', S: 'S', E: 'E', O: 'O' });

export class Cell {
  constructor({ isMountain = false, treasureCount = 0 } = {}) {
    this.isMountain = isMountain;
    this.treasureCount = treasureCount;
  }
}

export class MapGrid {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.cells = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => new Cell())
    );
  }
  inBounds([x, y]) {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }
  get([x, y]) {
    return this.cells[y][x];
  }
  setMountain([x, y]) {
    this.cells[y][x] = new Cell({ isMountain: true, treasureCount: 0 });
  }
  addTreasures([x, y], n) {
    const cell = this.get([x, y]);
    if (cell.isMountain) throw new Error(`Cannot place treasure on mountain at ${x},${y}`);
    cell.treasureCount += n;
  }
}

export class Adventurer {
  constructor({ name, position, orientation, moves }) {
    this.name = name;
    this.position = position;
    this.orientation = orientation;
    this.moves = moves;
    this.collected = 0;
    this.nextIndex = 0;
  }
  hasNext() { return this.nextIndex < this.moves.length; }
  peek() { return this.moves[this.nextIndex]; }
  consume() { this.nextIndex += 1; }
}

export function forward([x, y], o) {
  switch (o) {
    case Orientation.N: return [x, y - 1];
    case Orientation.S: return [x, y + 1];
    case Orientation.E: return [x + 1, y];
    case Orientation.O: return [x - 1, y];
    default: return [x, y];
  }
}

export function turnLeft(o) {
  return { N: 'O', O: 'S', S: 'E', E: 'N' }[o];
}

export function turnRight(o) {
  return { N: 'E', E: 'S', S: 'O', O: 'N' }[o];
}