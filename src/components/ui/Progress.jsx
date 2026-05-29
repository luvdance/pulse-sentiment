import { C } from "../../theme.js";

export default function Progress({ step, steps }) {
  return (
    <div style={st.wrap}>
      {steps.map((s, i) => (
        <div key={s} style={{ flex: 1, textAlign: "center" }}>
          <div style={st.bar(i <= step)} />
          <div style={st.label(i === step)}>{s}</div>
        </div>
      ))}
    </div>
  );
}

const st = {
  wrap: { display: "flex", gap: 8, marginBottom: 26 },
  bar: (on) => ({ height: 5, borderRadius: 3, background: on ? C.accent : C.line, transition: ".3s" }),
  label: (cur) => ({
    fontSize: 10.5, marginTop: 6, fontWeight: cur ? 700 : 500,
    color: cur ? C.ink : C.muted, letterSpacing: ".02em",
  }),
};
