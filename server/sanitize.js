// Server-side validation. A response only counts if it's well-formed — this is
// what keeps the counter honest. We sanitize rather than trust the client.
import { ISSUES, PARTIES, ZONES } from "../src/constants.js";

const ISSUE_IDS = new Set(ISSUES.map((i) => i.id));
const DIRECTIONS = new Set(["right", "wrong", "unsure"]);
const SENTIMENTS = new Set(["approve", "neutral", "disapprove"]);
const ZONE_SET = new Set(ZONES);
const PARTY_SET = new Set(PARTIES);

export function sanitize(body = {}) {
  const direction = DIRECTIONS.has(body.direction) ? body.direction : null;

  let issues = Array.isArray(body.issues) ? body.issues.filter((i) => ISSUE_IDS.has(i)) : [];
  issues = [...new Set(issues)].slice(0, 3); // dedupe, cap at 3

  const parties = {};
  if (body.parties && typeof body.parties === "object") {
    for (const [p, v] of Object.entries(body.parties)) {
      if (PARTY_SET.has(p) && SENTIMENTS.has(v)) parties[p] = v;
    }
  }

  const zone = ZONE_SET.has(body.zone) ? body.zone : "Prefer not to say";
  return { direction, issues, parties, zone };
}
