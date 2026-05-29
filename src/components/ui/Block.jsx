import { C } from "../../theme.js";
import { sh } from "../../styles/shared.js";

// A titled question block used inside the survey.
export default function Block({ kicker, title, sub, children }) {
  return (
    <div>
      <div style={sh.kicker}>{kicker}</div>
      <h3 style={sh.qTitle}>{title}</h3>
      {sub && <p style={{ ...sh.fine, marginTop: -6 }}>{sub}</p>}
      <div style={{ marginTop: 16, display: "grid", gap: 10 }}>{children}</div>
    </div>
  );
}
