// PULSE API — stores anonymous opinion responses and serves the derived aggregate.
import express from "express";
import cors from "cors";
import { insertResponse, allResponses, count } from "./db.js";
import { computeAggregate } from "./aggregate.js";
import { sanitize } from "./sanitize.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true, stored: count() }));

// The dashboard reads this. Counter = number of stored responses.
app.get("/api/aggregate", (_req, res) => {
  res.json(computeAggregate(allResponses()));
});

// One submission = one stored row. Returns the fresh aggregate so the client
// immediately reflects the new count.
app.post("/api/respond", (req, res) => {
  const clean = sanitize(req.body || {});
  const meaningful =
    clean.direction || clean.issues.length || Object.keys(clean.parties).length;
  if (!meaningful) return res.status(400).json({ error: "Empty response — nothing to record." });

  insertResponse({ created_at: new Date().toISOString(), ...clean });
  res.status(201).json(computeAggregate(allResponses()));
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () => console.log(`PULSE API listening on http://localhost:${PORT}`));
