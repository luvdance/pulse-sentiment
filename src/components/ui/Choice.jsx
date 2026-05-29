import { C } from "../../theme.js";

// A single selectable option (radio/checkbox-style pill).
export default function Choice({ active, small, onClick, children }) {
  return (
    <button onClick={onClick} style={st.choice(active, small)}>
      <span style={st.dot(active)} />
      {children}
    </button>
  );
}

const st = {
  choice: (a, small) => ({
    display: "flex", alignItems: "center", gap: 11, textAlign: "left",
    padding: small ? "12px 14px" : "16px 18px", borderRadius: 11,
    fontSize: small ? 14 : 15.5, fontWeight: 500, width: "100%",
    color: a ? C.accentDk : C.ink,
    background: a ? "#eaf4ee" : C.paper,
    border: `1.5px solid ${a ? C.accent : C.line}`,
    transition: ".15s",
  }),
  dot: (a) => ({
    width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
    border: `2px solid ${a ? C.accent : C.muted}`,
    background: a ? C.accent : "transparent",
    boxShadow: a ? "inset 0 0 0 2.5px #fff" : "none",
  }),
};
