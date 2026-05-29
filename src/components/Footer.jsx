import { C } from "../theme.js";

// Always-visible methodology + data-rights statement (NDPA transparency).
export default function Footer() {
  return (
    <footer style={st.footer}>
      <strong style={{ color: C.ink }}>Methodology &amp; limitations.</strong> Respondents are self-selected
      online participants — results are <em>not</em> a statistically representative sample of Nigerian voters
      and must not be read as a prediction or a count of actual votes. We collect only the responses shown,
      plus an optional geopolitical zone and age band. We do <strong>not</strong> collect names, phone numbers,
      email, exact location, or any voter-register / PVC / BVAS data. You may withdraw and request deletion at
      any time. This is a civic-feedback tool, independent of and not affiliated with INEC or any party.
    </footer>
  );
}

const st = {
  footer: {
    maxWidth: 920, margin: "26px auto 0", padding: "0 20px",
    fontSize: 12.5, color: C.muted, lineHeight: 1.6,
  },
};
