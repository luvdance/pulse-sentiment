// Pure aggregation: turn stored response rows into the shape the dashboard wants.
// The counter (`n`) is DERIVED from the rows here — it can never drift from
// what's actually stored.
import { ISSUES, PARTIES, ZONES } from "../src/constants.js";

export function emptyAggregate() {
  return {
    n: 0,
    direction: { right: 0, wrong: 0, unsure: 0 },
    issues: Object.fromEntries(ISSUES.map((i) => [i.id, 0])),
    parties: Object.fromEntries(PARTIES.map((p) => [p, { approve: 0, neutral: 0, disapprove: 0 }])),
    zones: Object.fromEntries(ZONES.map((z) => [z, 0])),
  };
}

export function computeAggregate(rows) {
  const a = emptyAggregate();
  for (const r of rows) {
    a.n += 1;
    if (r.direction && a.direction[r.direction] != null) a.direction[r.direction] += 1;
    for (const id of r.issues || []) if (a.issues[id] != null) a.issues[id] += 1;
    for (const [p, v] of Object.entries(r.parties || {})) {
      if (a.parties[p] && a.parties[p][v] != null) a.parties[p][v] += 1;
    }
    const z = r.zone || "Prefer not to say";
    if (a.zones[z] != null) a.zones[z] += 1;
  }
  return a;
}
