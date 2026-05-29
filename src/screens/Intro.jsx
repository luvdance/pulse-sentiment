import { C } from "../theme.js";
import { sh } from "../styles/shared.js";
import Stat from "../components/ui/Stat.jsx";

export default function Intro({ onStart, onView, n }) {
  return (
    <div className="fade" style={sh.card}>
      <div style={sh.kicker}>A national mood-check, not a ballot</div>
      <h1 style={sh.h1}>How does the country <span style={{ color: C.accent }}>feel</span> right now?</h1>
      <p style={sh.lead}>
        Three minutes of opinion — on the direction of the country, the issues that matter to you,
        and how you view the parties. Anonymous, optional, and built to give citizens and candidates
        an honest read on public sentiment ahead of 2027.
      </p>
      <div style={st.statRow}>
        <Stat big={n.toLocaleString()} small="opinions gathered" />
        <Stat big="0" small="identifying details collected" />
        <Stat big="3 min" small="to complete" />
      </div>
      <div style={sh.btnRow}>
        <button style={sh.primary} onClick={onStart}>Share your view →</button>
        <button style={sh.ghost} onClick={onView}>Just show me the results</button>
      </div>
      <p style={sh.fine}>By continuing you'll first see exactly what we collect and why.</p>
    </div>
  );
}

const st = {
  statRow: { display: "flex", gap: 14, margin: "4px 0 24px", flexWrap: "wrap" },
};
