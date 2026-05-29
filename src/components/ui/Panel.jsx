import { C } from "../../theme.js";

// A dashboard card. `wide` makes it span the full grid width.
export default function Panel({ title, wide, children }) {
  return (
    <div style={{ ...st.panel, gridColumn: wide ? "1 / -1" : "auto" }}>
      <div style={st.title}>{title}</div>
      {children}
    </div>
  );
}

const st = {
  panel: { background: "#fffdf7", border: `1px solid ${C.line}`, borderRadius: 14, padding: "18px 18px 14px" },
  title: { fontSize: 13, fontWeight: 700, letterSpacing: ".02em", color: C.ink, marginBottom: 10 },
};
