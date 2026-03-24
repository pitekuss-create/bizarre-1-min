import { T } from "../../theme/tokens";

const STEPS = [
  {
    num: "01",
    icon: "🎬",
    title: "템플릿 결제",
    body: "메뉴판에서 원하는 미친 짓 고르고 결제. 결제 후 온보딩 폼으로 브랜드 정보를 입력해주세요.",
  },
  {
    num: "02",
    icon: "📦",
    title: "제품 발송",
    body: "가이드에 따라 제품만 택배로 보내주세요. 현장 세팅, 소품 구매, 알바 섭외는 전부 저희가 합니다.",
  },
  {
    num: "03",
    icon: "⚡",
    title: "7일 뒤 영상 수령",
    body: "mp4 파일로 카카오톡 전송. 유튜브 쇼츠, 인스타 릴스에 바로 올리시면 됩니다.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-[#050505] py-24 px-9">
      <div className="max-w-[1000px] mx-auto">
        <p style={{ ...T.lbl, fontSize: 11, color: "#39FF14", marginBottom: 20 }}>HOW IT WORKS</p>
        <h2
          style={{
            ...T.h,
            fontSize: "clamp(24px, 4.8vw, 52px)",
            marginBottom: 56,
          }}
        >
          딱 <span style={{ color: "#39FF14" }}>3단계</span>입니다.
        </h2>
        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-[#090909] border border-[#1c1c1c] rounded-lg p-8 overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-[28px]">{step.icon}</span>
                <span
                  style={{
                    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                    fontWeight: 800,
                    fontSize: 52,
                    color: "rgba(57,255,20,0.08)",
                    lineHeight: 1,
                  }}
                >
                  {step.num}
                </span>
              </div>
              <h3 style={{ ...T.h, fontSize: 17, color: "#fff", marginBottom: 12 }}>{step.title}</h3>
              <p style={{ ...T.b, fontSize: 13, color: "#b0b0b0" }}>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
