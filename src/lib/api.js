// ---------------------------------------------------------------------------
// Data layer. Talks to the PULSE API (see /server). The counter and every
// chart are derived server-side from actually-stored responses.
//
// In dev, Vite proxies /api -> http://localhost:8787 (see vite.config.js).
// In production, set VITE_API_BASE_URL to your deployed API origin.
//
// If the API is unreachable, we fall back to a local read-only seed so the UI
// still renders — but nothing is recorded until the API is up.
// ---------------------------------------------------------------------------
import { SEED } from "../constants.js";

const BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function loadAggregate() {
  try {
    const r = await fetch(`${BASE}/api/aggregate`);
    if (r.ok) return await r.json();
    throw new Error(`HTTP ${r.status}`);
  } catch (e) {
    console.warn("[PULSE] API unreachable, showing local fallback:", e.message);
    return { ...SEED(), _offline: true };
  }
}

// draft = { direction, issues: string[], parties: {[party]: 'approve'|'neutral'|'disapprove'}, zone }
// Returns the fresh server aggregate (counter already updated).
export async function submitResponse(draft) {
  const r = await fetch(`${BASE}/api/respond`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(draft),
  });
  if (!r.ok) {
    const msg = await r.json().catch(() => ({}));
    throw new Error(msg.error || `Could not record response (HTTP ${r.status}).`);
  }
  return r.json();
}
