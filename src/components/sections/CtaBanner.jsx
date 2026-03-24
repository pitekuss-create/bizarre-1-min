import { T } from "../../theme/tokens";

export default function CtaBanner() {
  return (
    <div className="bg-neon py-[68px] px-9 text-center">
      <h2
        style={{
          ...T.h,
          fontSize: "clamp(22px, 4.2vw, 46px)",
          color: "#000",
          marginBottom: 14,
        }}
      >
        지금 바로 첫 번째 미친 짓, 시작하세요.
      </h2>
      <p
        className="mb-8"
        style={{
          fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
          fontSize: 15,
          letterSpacing: "0.05em",
          color: "rgba(0,50,0,0.65)",
        }}
      >
        정찰제 · 숨겨진 비용 없음 · 7일 납품 보장
      </p>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="py-4 px-12 font-sans font-black text-base cursor-pointer rounded-lg border-2 border-black"
        style={{
          background: "#000",
          color: "#39FF14",
          letterSpacing: "0.06em",
        }}
      >
        메뉴판 보러가기 →
      </button>
    </div>
  );
}
