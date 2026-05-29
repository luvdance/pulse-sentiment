import { C } from "../../theme.js";

export default function Stat({ big, small }) {
  return (
    <div style={st.stat}>
      <div style={st.big}>{big}</div>
      <div style={st.small}>{small}</div>
    </div>
  );
}

const st = {
  stat: { background: C.paper2, borderRadius: 12, padding: "14px 18px", flex: "1 1 140px", minWidth: 120 },
  big: { fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 700, color: C.accentDk },
  small: { fontSize: 12, color: C.ink2, marginTop: 2 },
};
