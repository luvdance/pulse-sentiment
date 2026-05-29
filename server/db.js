// Storage. Zero-dependency, append-only NDJSON file: one anonymous response
// per line. Portable (no native build), crash-friendly, and honest — the
// counter is just the number of stored lines.
//
// FOR PRODUCTION: swap this module for Postgres / SQLite / your managed DB.
// Keep the same three exports (insertResponse, allResponses, count) and nothing
// else in the server changes. Store OPINION only — never identifiers.
import { mkdirSync, existsSync, appendFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "data");
mkdirSync(DATA_DIR, { recursive: true });
const FILE = join(DATA_DIR, "responses.ndjson");

export function insertResponse(r) {
  const line = JSON.stringify({
    created_at: r.created_at,
    direction: r.direction,
    issues: r.issues || [],
    parties: r.parties || {},
    zone: r.zone,
  });
  appendFileSync(FILE, line + "\n");
}

export function allResponses() {
  if (!existsSync(FILE)) return [];
  const rows = [];
  for (const line of readFileSync(FILE, "utf8").split("\n")) {
    const t = line.trim();
    if (!t) continue;
    try { rows.push(JSON.parse(t)); } catch { /* skip a corrupt line */ }
  }
  return rows;
}

export function count() {
  return allResponses().length;
}
