import { C } from "../theme.js";

export default function Header({ onParticipate, onViewResults, viewing }) {
  return (
    <header style={st.header}>
      <div style={st.brand}>
        <div style={st.logoMark}>◗</div>
        <div>
          <div style={st.logoText}>PULSE</div>
          <div style={st.logoSub}>citizen sentiment · 2027 cycle</div>
        </div>
      </div>
      <nav style={st.nav}>
        <button style={st.navBtn(!viewing)} onClick={onParticipate}>Participate</button>
        <button style={st.navBtn(viewing)} onClick={onViewResults}>View results</button>
      </nav>
    </header>
  );
}

const st = {
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "18px 24px", maxWidth: 920, margin: "0 auto",
  },
  brand: { display: "flex", alignItems: "center", gap: 11 },
  logoMark: {
    width: 34, height: 34, borderRadius: 9, background: C.accent, color: C.paper,
    display: "grid", placeItems: "center", fontSize: 20,
  },
  logoText: { fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 22, letterSpacing: "-.01em", lineHeight: 1 },
  logoSub: { fontSize: 10.5, color: C.muted, letterSpacing: ".04em", marginTop: 2 },
  nav: { display: "flex", gap: 4, background: C.paper2, padding: 4, borderRadius: 10 },
  navBtn: (a) => ({
    padding: "7px 14px", borderRadius: 7, fontSize: 13, fontWeight: 600,
    background: a ? C.ink : "transparent", color: a ? C.paper : C.ink2,
  }),
};
