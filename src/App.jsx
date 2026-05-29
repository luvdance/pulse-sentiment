import { useState, useEffect } from "react";
import { loadAggregate, submitResponse } from "./lib/api.js";
import Ribbon from "./components/Ribbon.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Loading from "./components/ui/Loading.jsx";
import Intro from "./screens/Intro.jsx";
import Consent from "./screens/Consent.jsx";
import Survey from "./screens/Survey.jsx";
import Done from "./screens/Done.jsx";
import Dashboard from "./screens/Dashboard.jsx";
import { C } from "./theme.js";

const STEPS = ["Direction", "Priorities", "Sentiment", "About you"];

export default function App() {
  const [stage, setStage] = useState("intro"); // intro | consent | survey | done | dashboard
  const [step, setStep] = useState(0);
  const [agg, setAgg] = useState(null);
  const [loading, setLoading] = useState(true);

  // response draft
  const [direction, setDirection] = useState(null);
  const [issues, setIssues] = useState([]);
  const [parties, setParties] = useState({});
  const [zone, setZone] = useState(null);

  // submission status
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let on = true;
    loadAggregate().then((a) => { if (on) { setAgg(a); setLoading(false); } });
    return () => { on = false; };
  }, []);

  const toggleIssue = (id) =>
    setIssues((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id)
        : prev.length >= 3 ? prev : [...prev, id]);

  const setParty = (p, v) =>
    setParties((prev) => ({ ...prev, [p]: prev[p] === v ? null : v }));

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const next = await submitResponse({ direction, issues, parties, zone });
      setAgg(next);
      setStage("done");
    } catch (e) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const canNext =
    (step === 0 && direction) ||
    (step === 1 && issues.length > 0) ||
    step === 2 || step === 3;

  return (
    <div style={st.shell}>
      <Ribbon />
      <Header
        viewing={stage === "dashboard"}
        onParticipate={() => setStage("intro")}
        onViewResults={() => setStage("dashboard")}
      />

      <main style={st.main}>
        {loading ? <Loading /> :
          stage === "intro" ? (
            <Intro n={agg.n} onStart={() => setStage("consent")} onView={() => setStage("dashboard")} />
          ) :
          stage === "consent" ? (
            <Consent onAgree={() => { setStage("survey"); setStep(0); }} onBack={() => setStage("intro")} />
          ) :
          stage === "survey" ? (
            <Survey
              step={step} steps={STEPS}
              direction={direction} setDirection={setDirection}
              issues={issues} toggleIssue={toggleIssue}
              parties={parties} setParty={setParty}
              zone={zone} setZone={setZone}
              canNext={canNext}
              submitting={submitting}
              error={error}
              onPrev={() => (step === 0 ? setStage("consent") : setStep(step - 1))}
              onNext={() => (step < 3 ? setStep(step + 1) : handleSubmit())}
            />
          ) :
          stage === "done" ? (
            <Done onView={() => setStage("dashboard")} />
          ) :
          <Dashboard agg={agg} />}
      </main>

      <Footer />
    </div>
  );
}

const st = {
  shell: { color: C.ink, minHeight: "100%", paddingBottom: 40 },
  main: { maxWidth: 920, margin: "0 auto", padding: "8px 20px" },
};
