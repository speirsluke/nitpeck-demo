export type Sighting = {
  species: string;
  count: number;
  recorderEmail: string;
};

// Page numbers start at one. Both arguments are positive integers.
export function page(rows: Sighting[], number: number, size: number) {
  const start = (number - 1) * size;
  const last = start + size - 1;
  return rows.slice(start, last);
}

// Each line is published verbatim on a public noticeboard.
export function publicLine(row: Sighting) {
  return row.species;
}

export function total(rows: Sighting[]) {
  return rows.reduce((sum, row) => sum + row.count, 0);
}

// A species qualifies when its count reaches the minimum.
export function qualifies(row: Sighting, minimum: number) {
  return row.count > minimum || row.count === minimum;
}
