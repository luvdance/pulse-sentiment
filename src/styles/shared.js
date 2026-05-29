// Style fragments reused across screens. Component-specific styles live
// co-located in their own component files.
import { C } from "../theme.js";

export const sh = {
  card: {
    background: "#fffdf7", border: `1px solid ${C.line}`, borderRadius: 16,
    padding: "30px 30px 26px",
    boxShadow: "0 1px 0 rgba(0,0,0,.02), 0 18px 40px -28px rgba(40,35,20,.35)",
  },
  kicker: {
    fontSize: 11.5, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase",
    color: C.clay, marginBottom: 10,
  },
  h1: {
    fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 38, lineHeight: 1.05,
    letterSpacing: "-.02em", margin: "0 0 14px",
  },
  h2: {
    fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 27,
    letterSpacing: "-.01em", margin: "0 0 12px",
  },
  qTitle: {
    fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 22, lineHeight: 1.2, margin: "0 0 2px",
  },
  lead: { fontSize: 16, lineHeight: 1.55, color: C.ink2, maxWidth: 560, margin: "0 0 22px" },
  fine: { fontSize: 12.5, color: C.muted, lineHeight: 1.5, marginTop: 14 },
  btnRow: { display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap", alignItems: "center" },
  primary: {
    background: C.accent, color: "#fff", padding: "13px 22px", borderRadius: 10,
    fontSize: 15, fontWeight: 600, boxShadow: "0 8px 20px -10px rgba(15,107,71,.7)",
  },
  ghost: {
    background: "transparent", color: C.ink2, padding: "13px 16px", borderRadius: 10,
    fontSize: 14, fontWeight: 600, border: `1px solid ${C.line}`,
  },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
};
