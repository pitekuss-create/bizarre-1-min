import { T, NEON } from "../../theme/tokens";

export default function NeonBtn({ children, onClick, outline = false, style: sx = {}, disabled = false, className = '' }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        background: outline ? "transparent" : NEON,
        color: outline ? NEON : "#000",
        border: `1px solid ${NEON}`,
        padding: "10px 22px",
        borderRadius: 6,
        cursor: disabled ? "default" : "pointer",
        ...T.lbl,
        fontSize: 13,
        transition: "all 0.18s",
        opacity: disabled ? 0.5 : 1,
        display: "flex",
        alignItems: "center",
        gap: 6,
        ...sx,
      }}
    >
      {children}
    </button>
  );
}
