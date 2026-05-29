import { C } from "../theme.js";
import { sh } from "../styles/shared.js";
import { ISSUES, PARTIES, ZONES } from "../constants.js";
import Block from "../components/ui/Block.jsx";
import Choice from "../components/ui/Choice.jsx";
import Progress from "../components/ui/Progress.jsx";

export default function Survey({
  step, steps,
  direction, setDirection,
  issues, toggleIssue,
  parties, setParty,
  zone, setZone,
  canNext, submitting, error, onPrev, onNext,
}) {
  return (
    <div className="fade" style={sh.card}>
      <Progress step={step} steps={steps} />

      {step === 0 && (
        <Block kicker="Question 1 of 4" title="Generally, do you feel the country is heading in the right direction?">
          {[["right", "Right direction"], ["wrong", "Wrong direction"], ["unsure", "Not sure"]].map(([v, l]) => (
            <Choice key={v} active={direction === v} onClick={() => setDirection(v)}>{l}</Choice>
          ))}
        </Block>
      )}

      {step === 1 && (
        <Block kicker="Question 2 of 4" title="Which issues matter most to you? (pick up to 3)">
          <div style={sh.grid2}>
            {ISSUES.map((i) => (
              <Choice key={i.id} active={issues.includes(i.id)} small onClick={() => toggleIssue(i.id)}>
                {i.label}
              </Choice>
            ))}
          </div>
          <div style={st.hint}>{issues.length}/3 selected</div>
        </Block>
      )}

      {step === 2 && (
        <Block
          kicker="Question 3 of 4"
          title="How do you view each party today?"
          sub="Opinion only — this is not a vote. Skip any you'd rather not answer.">
          {PARTIES.map((party) => (
            <div key={party} style={st.partyRow}>
              <div style={st.partyName}>{party}</div>
              <div style={st.segs}>
                {[["approve", "Favourable"], ["neutral", "Neutral"], ["disapprove", "Unfavourable"]].map(([v, l]) => (
                  <button key={v} style={st.seg(parties[party] === v, v)} onClick={() => setParty(party, v)}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </Block>
      )}

      {step === 3 && (
        <Block kicker="Question 4 of 4 · optional" title="A little context helps us read the mood by region.">
          <div style={st.label}>Your geopolitical zone</div>
          <div style={sh.grid2}>
            {ZONES.map((z) => (
              <Choice key={z} active={zone === z} small onClick={() => setZone(z)}>{z}</Choice>
            ))}
          </div>
        </Block>
      )}

      {error && <div style={st.error}>{error}</div>}

      <div style={sh.btnRow}>
        <button style={sh.ghost} onClick={onPrev} disabled={submitting}>← Back</button>
        <button
          style={{ ...sh.primary, opacity: canNext && !submitting ? 1 : 0.4, pointerEvents: canNext && !submitting ? "auto" : "none" }}
          onClick={onNext}>
          {step < 3 ? "Next →" : submitting ? "Recording…" : "Submit my view ✓"}
        </button>
      </div>
    </div>
  );
}

const st = {
  hint: { fontSize: 12.5, color: C.muted, fontWeight: 600 },
  error: {
    marginTop: 16, padding: "10px 14px", borderRadius: 9, fontSize: 13, fontWeight: 600,
    background: "#f7ece3", color: C.clay, border: `1px solid ${C.clay}`,
  },
  label: { fontSize: 13, fontWeight: 700, color: C.ink2, marginBottom: 2 },
  partyRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "10px 0", borderBottom: `1px solid ${C.line}`, gap: 12, flexWrap: "wrap",
  },
  partyName: { fontWeight: 700, fontSize: 15, minWidth: 96 },
  segs: { display: "flex", gap: 6 },
  seg: (a, v) => ({
    padding: "8px 12px", borderRadius: 8, fontSize: 12.5, fontWeight: 600,
    border: `1.5px solid ${a ? (v === "disapprove" ? C.clay : v === "approve" ? C.accent : C.muted) : C.line}`,
    background: a ? (v === "disapprove" ? "#f7ece3" : v === "approve" ? "#eaf4ee" : C.paper2) : C.paper,
    color: a ? (v === "disapprove" ? C.clay : v === "approve" ? C.accentDk : C.ink2) : C.ink2,
  }),
};
