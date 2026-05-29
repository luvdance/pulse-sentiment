import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer,
  PieChart, Pie, LabelList,
} from "recharts";
import { C } from "../theme.js";
import { sh } from "../styles/shared.js";
import { ISSUES, PARTIES, ZONES, PALETTE } from "../constants.js";
import Panel from "../components/ui/Panel.jsx";

export default function Dashboard({ agg }) {
  const issueData = useMemo(
    () => ISSUES.map((i) => ({ name: i.label, value: agg.issues[i.id] }))
      .sort((a, b) => b.value - a.value),
    [agg]
  );

  const dirData = useMemo(() => ([
    { name: "Right direction", value: agg.direction.right, fill: C.accent },
    { name: "Wrong direction", value: agg.direction.wrong, fill: C.clay },
    { name: "Not sure", value: agg.direction.unsure, fill: C.muted },
  ]), [agg]);
  const dirTotal = dirData.reduce((s, d) => s + d.value, 0) || 1;

  const partyData = useMemo(
    () => PARTIES.map((p) => {
      const o = agg.parties[p];
      const tot = o.approve + o.neutral + o.disapprove || 1;
      return { name: p, net: Math.round(((o.approve - o.disapprove) / tot) * 100), ...o };
    }).sort((a, b) => b.net - a.net),
    [agg]
  );

  const zoneData = useMemo(
    () => ZONES.filter((z) => z !== "Prefer not to say")
      .map((z) => ({ name: z.replace("North", "N.").replace("South", "S."), value: agg.zones[z] })),
    [agg]
  );

  return (
    <div className="fade" style={{ display: "grid", gap: 18 }}>
      <div style={{ ...sh.card, paddingBottom: 18 }}>
        <div style={sh.kicker}>Live aggregate · sample size {agg.n.toLocaleString()}</div>
        <h2 style={sh.h2}>The national mood, right now</h2>
        <p style={{ ...sh.fine, marginTop: -4 }}>
          Self-selected respondents. Indicative of opinion among participants only — not a representative
          forecast of the 2027 result.
        </p>
      </div>

      <div style={st.grid}>
        <Panel title="Direction of the country">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ResponsiveContainer width="55%" height={170}>
              <PieChart>
                <Pie data={dirData} dataKey="value" innerRadius={42} outerRadius={70} paddingAngle={2} stroke="none">
                  {dirData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {dirData.map((d) => (
                <div key={d.name} style={st.legendRow}>
                  <span style={{ ...st.swatch, background: d.fill }} />
                  <span style={{ flex: 1 }}>{d.name}</span>
                  <strong>{Math.round((d.value / dirTotal) * 100)}%</strong>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel title="Participation by zone">
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={zoneData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: C.ink2 }} axisLine={false} tickLine={false} interval={0} />
              <YAxis tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {zoneData.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Top issues for voters" wide>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={issueData} layout="vertical" margin={{ top: 0, right: 40, left: 8, bottom: 0 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={150}
                tick={{ fontSize: 11, fill: C.ink }} axisLine={false} tickLine={false} />
              <Bar dataKey="value" radius={[0, 5, 5, 0]} barSize={16}>
                {issueData.map((_, i) => <Cell key={i} fill={i === 0 ? C.clay : C.accent} />)}
                <LabelList dataKey="value" position="right" style={{ fontSize: 11, fill: C.ink2 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Net party sentiment  ·  favourable − unfavourable" wide>
          <div style={{ display: "grid", gap: 10, marginTop: 4 }}>
            {partyData.map((p) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 92, fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                <div style={st.netTrack}>
                  <div style={st.netZero} />
                  <div style={{
                    position: "absolute", top: 3, bottom: 3,
                    left: p.net >= 0 ? "50%" : `${50 + p.net / 2}%`,
                    width: `${Math.abs(p.net) / 2}%`,
                    background: p.net >= 0 ? C.accent : C.clay,
                    borderRadius: 4,
                  }} />
                </div>
                <div style={{
                  width: 48, textAlign: "right", fontWeight: 700, fontSize: 13,
                  color: p.net >= 0 ? C.accentDk : C.clay,
                }}>
                  {p.net > 0 ? "+" : ""}{p.net}
                </div>
              </div>
            ))}
          </div>
          <p style={sh.fine}>
            Parties listed alphabetically within the survey; sorted here by net sentiment. Order implies no endorsement.
          </p>
        </Panel>
      </div>
    </div>
  );
}

const st = {
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 },
  legendRow: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.ink2, padding: "3px 0" },
  swatch: { width: 11, height: 11, borderRadius: 3, flexShrink: 0 },
  netTrack: { position: "relative", flex: 1, height: 24, background: C.paper2, borderRadius: 6 },
  netZero: { position: "absolute", left: "50%", top: 0, bottom: 0, width: 1.5, background: C.line },
};
