import { C } from "../theme.js";

// The permanent legal banner. This is the single most important UI element:
// it keeps the platform unmistakably an opinion poll, never a parallel vote.
export default function Ribbon() {
  return (
    <div style={st.ribbon}>
      <span style={st.dot} />
      INDEPENDENT &amp; UNOFFICIAL OPINION POLL · NOT AFFILIATED WITH INEC · NOT A VOTE OR A FORECAST
    </div>
  );
}

const st = {
  ribbon: {
    background: C.ink, color: C.paper, fontSize: 10.5, letterSpacing: ".08em",
    fontWeight: 600, textAlign: "center", padding: "7px 12px",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
  },
  dot: { width: 6, height: 6, borderRadius: "50%", background: C.clay, display: "inline-block" },
};
