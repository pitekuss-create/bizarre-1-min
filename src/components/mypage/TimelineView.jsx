import { T, NEON } from "../../theme/tokens";
import { TIMELINE_STEPS, TIMELINE_CONTENT } from "../../constants/timelineSteps";

export default function TimelineView({ activeStep, setActiveStep, selectedOrder }) {
  const content = TIMELINE_CONTENT[activeStep] ?? TIMELINE_CONTENT[0];

  return (
    <div className="font-sans">
      {/* 타임라인 상단 */}
      <div className="flex justify-between items-center gap-2 mb-10 overflow-x-auto pb-2">
        {TIMELINE_STEPS.map((step) => (
          <button
            key={step.id}
            onClick={() => setActiveStep(step.id)}
            className="shrink-0 px-4 py-3 rounded-lg transition-all font-sans font-bold text-sm whitespace-nowrap"
            style={{
              background: activeStep === step.id ? "rgba(57,255,20,0.15)" : "#0d0d0d",
              border: `1px solid ${activeStep === step.id ? NEON : "#1a1a1a"}`,
              color: activeStep === step.id ? NEON : "#aaa",
              letterSpacing: "0.04em",
            }}
          >
            {step.label}
          </button>
        ))}
      </div>

      {/* 상세 설명 영역 */}
      <div
        className="rounded-xl overflow-hidden mb-10 border border-[#1a1a1a]"
        style={{ background: "#0d0d0d" }}
      >
        <div className="p-6 border-b border-[#1a1a1a]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{content.emoji}</span>
            <h3 style={{ ...T.h, fontSize: 20, color: "#fff" }}>{content.title}</h3>
          </div>
          <p style={{ ...T.b, fontSize: 15, color: "#ccc", lineHeight: 1.8 }}>{content.desc}</p>
        </div>

        {/* 가짜 편집 화면 이미지 */}
        <div
          className="aspect-video flex items-center justify-center"
          style={{
            background: "linear-gradient(180deg, #0a0a0a 0%, #111 100%)",
            borderTop: "1px solid #151515",
          }}
        >
          <div
            className="w-[90%] max-w-[480px] h-[70%] rounded-lg overflow-hidden flex flex-col"
            style={{
              background: "#111",
              border: "1px solid #222",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            {/* 가짜 타이틀바 */}
            <div className="h-8 flex items-center gap-2 px-3" style={{ background: "#1a1a1a" }}>
              <div className="w-3 h-3 rounded-full" style={{ background: "#333" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#333" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#333" }} />
              <span className="ml-4 text-[10px] text-[#ccc] font-sans">
                {content.title} — 편집 미리보기
              </span>
            </div>
            {/* 가짜 캔버스 */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 relative">
              <span className="text-6xl opacity-40">{content.emoji}</span>
              <span className="text-xs font-sans mt-4" style={{ color: "#ccc" }}>
                Step {activeStep + 1}/6
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
