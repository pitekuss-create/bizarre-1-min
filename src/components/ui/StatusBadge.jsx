import { NEON } from "../../theme/tokens";
import { ORDER_STATUS } from "../../constants/orderStatus";

const STATUS_STYLE = {
  deposit_pending: { bg: "#1c1400", color: "#FFD060", border: "#5a4200" },
  payment_complete: { bg: "#001633", color: "#5aaeff", border: "#003366" },
  filming: { bg: "#001633", color: "#5aaeff", border: "#003366" },
  editing: { bg: "#001633", color: "#5aaeff", border: "#003366" },
  completed: { bg: "#001a00", color: NEON, border: "#003300" },
  // 레거시 호환
  pending: { bg: "#1c1400", color: "#FFD060", border: "#5a4200" },
  in_progress: { bg: "#001633", color: "#5aaeff", border: "#003366" },
};

export default function StatusBadge({ status }) {
  const s = STATUS_STYLE[status] ?? STATUS_STYLE.deposit_pending;
  const label = ORDER_STATUS[status] ?? "입금 대기";
  return (
    <span
      className="font-sans"
      style={{
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 3,
        letterSpacing: "0.08em",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}
