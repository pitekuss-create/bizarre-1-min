import { NEON } from "../../theme/tokens";

export default function Ticker() {
  return (
    <div
      className="overflow-hidden whitespace-nowrap py-2 bg-black"
      style={{
        borderTop: `1px solid ${NEON}`,
        borderBottom: `1px solid ${NEON}`,
      }}
    >
      <span
        className="animate-ticker inline-block font-bold"
        style={{
          fontSize: 11,
          letterSpacing: "0.16em",
          color: NEON,
        }}
      >
        {"바이럴 콘텐츠 전문 · ZzalZzal · 10만원에 1분짜리 미친 짓 · 소상공인 전용 · 7일 납품 보장 · 정찰제 · 숨겨진 비용 없음 ·   ".repeat(
          4
        )}
      </span>
    </div>
  );
}
