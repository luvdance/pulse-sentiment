import { C } from "../theme.js";
import { sh } from "../styles/shared.js";

export default function Done({ onView }) {
  return (
    <div className="fade" style={{ ...sh.card, textAlign: "center" }}>
      <div style={st.check}>✓</div>
      <h2 style={sh.h2}>Your opinion has been added.</h2>
      <p style={sh.lead}>It's anonymous and now part of the aggregate picture. See where the country stands.</p>
      <div style={{ ...sh.btnRow, justifyContent: "center" }}>
        <button style={sh.primary} onClick={onView}>View the live results →</button>
      </div>
    </div>
  );
}

const st = {
  check: {
    width: 64, height: 64, borderRadius: "50%", background: C.accent, color: "#fff",
    fontSize: 34, display: "grid", placeItems: "center", margin: "0 auto 18px",
  },
};
