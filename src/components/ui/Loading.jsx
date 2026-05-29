import { C } from "../../theme.js";
import { sh } from "../../styles/shared.js";

export default function Loading() {
  return <div style={{ ...sh.card, textAlign: "center", color: C.muted }}>Loading live sentiment…</div>;
}
