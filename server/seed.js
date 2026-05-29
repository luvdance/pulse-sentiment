// Optional: insert synthetic anonymous responses so the dashboard isn't empty
// in a demo. These are REAL stored rows (the counter stays honest) — just fake
// people. Run: npm run seed [count]   ·   default 600. Skip for a real launch.
import { insertResponse, count } from "./db.js";
import { ISSUES, PARTIES, ZONES } from "../src/constants.js";

const N = Number(process.argv[2] || 600);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const weighted = (pairs) => {
  const total = pairs.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * total;
  for (const [v, w] of pairs) { if ((r -= w) <= 0) return v; }
  return pairs[0][0];
};

for (let i = 0; i < N; i++) {
  const direction = weighted([["wrong", 6], ["right", 2], ["unsure", 1.5]]);
  const issuePool = [...ISSUES.map((x) => x.id)];
  const k = 1 + Math.floor(Math.random() * 3);
  const issues = [];
  while (issues.length < k && issuePool.length) {
    const id = weighted(issuePool.map((x) => [x, x === "economy" ? 4 : x === "security" ? 3 : 1.4]));
    issues.push(id);
    issuePool.splice(issuePool.indexOf(id), 1);
  }
  const parties = {};
  for (const p of PARTIES) {
    if (Math.random() < 0.75) parties[p] = weighted([["neutral", 3], ["approve", 2], ["disapprove", 2]]);
  }
  insertResponse({
    created_at: new Date().toISOString(),
    direction, issues, parties, zone: pick(ZONES),
  });
}

console.log(`Seeded ${N} synthetic responses. Total stored: ${count()}.`);
