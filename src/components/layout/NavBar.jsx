import { ArrowLeft } from "lucide-react";
import { T } from "../../theme/tokens";

export default function NavBar({ label, onBack, right }) {
  return (
    <nav
      className="sticky top-0 z-[200] bg-black border-b border-[#1a1a1a]"
      style={{
        padding: "0 36px",
        height: 58,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "#aaa",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            ...T.b,
            fontSize: 14,
          }}
        >
          <ArrowLeft size={15} /> 돌아가기
        </button>
        <span style={{ color: "#2a2a2a" }}>／</span>
        <span style={{ ...T.lbl, fontSize: 12, color: "#aaa" }}>{label}</span>
      </div>
      {right}
    </nav>
  );
}
