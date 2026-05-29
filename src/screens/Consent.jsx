import { useState } from "react";
import { C } from "../theme.js";
import { sh } from "../styles/shared.js";

export default function Consent({ onAgree, onBack }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="fade" style={sh.card}>
      <div style={sh.kicker}>Before you begin · informed consent</div>
      <h2 style={sh.h2}>What we collect, and what we never touch</h2>

      <div style={st.twoCol}>
        <div style={st.box(C.accent)}>
          <div style={st.boxHead}>We collect</div>
          <ul style={st.ul}>
            <li>Your answers to the four opinion questions</li>
            <li>An <em>optional</em> geopolitical zone (not your location)</li>
            <li>An <em>optional</em> age band</li>
          </ul>
        </div>
        <div style={st.box(C.clay)}>
          <div style={st.boxHead}>We never collect</div>
          <ul style={st.ul}>
            <li>Name, phone, email or address</li>
            <li>Exact / GPS location</li>
            <li>Voter register, PVC or BVAS data</li>
            <li>Anything tied to your identity</li>
          </ul>
        </div>
      </div>

      <p style={st.note}>
        Responses are aggregated and anonymous. This is an unofficial opinion poll — it is not a vote,
        not an official result, and not affiliated with INEC. You can withdraw at any time, and you can
        view the results without participating. Processing is on the basis of your consent under the
        Nigeria Data Protection Act, 2023.
      </p>

      <label style={st.check}>
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>I understand and consent to share my opinion on this basis.</span>
      </label>

      <div style={sh.btnRow}>
        <button style={sh.ghost} onClick={onBack}>← Back</button>
        <button
          style={{ ...sh.primary, opacity: ok ? 1 : 0.4, pointerEvents: ok ? "auto" : "none" }}
          onClick={onAgree}>
          Begin →
        </button>
      </div>
    </div>
  );
}

const st = {
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, margin: "6px 0 4px" },
  box: (clr) => ({
    border: `1px solid ${C.line}`, borderLeft: `4px solid ${clr}`,
    borderRadius: 10, padding: "14px 16px", background: C.paper,
  }),
  boxHead: { fontWeight: 700, fontSize: 14, marginBottom: 2 },
  ul: { fontSize: 13.5, color: C.ink2 },
  note: {
    fontSize: 13.5, color: C.ink2, lineHeight: 1.55, margin: "16px 0 14px",
    background: C.paper2, padding: "14px 16px", borderRadius: 10,
  },
  check: { display: "flex", gap: 10, alignItems: "center", fontSize: 14.5, fontWeight: 500, color: C.ink },
};
