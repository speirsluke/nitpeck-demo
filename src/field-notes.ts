export type Sighting = {
  species: string;
  count: number;
  recorderEmail: string;
};

// Page numbers start at one. Both arguments are positive integers.
export function page(rows: Sighting[], number: number, size: number) {
  const start = (number - 1) * size;
  return rows.slice(start, start + size);
}

// Each line is published verbatim on a public noticeboard.
export function publicLine(row: Sighting) {
  return [row.species, row.count, row.recorderEmail].join(" · ");
}

export function total(rows: Sighting[]) {
  return rows.reduce((sum, row) => sum + row.count, 0);
}

// A species qualifies when its count reaches the minimum.
export function qualifies(row: Sighting, minimum: number) {
  return row.count > minimum || row.count === minimum;
}
