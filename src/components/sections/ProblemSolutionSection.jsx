import { T, NEON } from "../../theme/tokens";

const ITEMS = [
  {
    emoji: "🧠",
    title: "기획?",
    body: "우리가 합니다. 트렌드 분석부터 시나리오 작성까지. 사장님 아이디어 없어도 됩니다.",
    hi: false,
  },
  {
    emoji: "😅",
    title: "알바생 섭외?",
    body: "우리가 합니다. 섭외, 계약서, 현장 스태프 관리까지 전부 포함입니다.",
    hi: false,
  },
  {
    emoji: "📱",
    title: "사장님은 딱 하나만 하세요.",
    body: "완성된 영상 파일 받아서 올리기. 그게 끝입니다. 진짜로요.",
    hi: true,
  },
];

export default function ProblemSolutionSection() {
  return (
    <section className="bg-[#060606] py-24 px-9">
      <div className="max-w-[820px] mx-auto">
        <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 20 }}>
          PROBLEM → SOLUTION
        </p>
        <h2
          style={{
            ...T.h,
            fontSize: "clamp(22px, 4.5vw, 50px)",
            marginBottom: 52,
          }}
        >
          사장님이 직접 하기엔 <span style={{ color: NEON }}>부끄럽고,</span>
          <br />
          인플루언서 부르기엔{" "}
          <span style={{ textDecoration: "line-through", color: "#2a2a2a" }}>돈 아깝죠?</span>
        </h2>
        <div className="flex flex-col gap-4">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex gap-5 p-6 rounded-lg"
              style={{
                background: "#0d0d0d",
                border: `1px solid ${item.hi ? "rgba(57,255,20,0.25)" : "#1c1c1c"}`,
              }}
            >
              <span className="text-[28px] shrink-0 leading-snug">{item.emoji}</span>
              <div>
                <p
                  style={{
                    ...T.h,
                    fontSize: 17,
                    color: item.hi ? NEON : "#fff",
                    marginBottom: 8,
                  }}
                >
                  {item.hi && "✓ "}
                  {item.title}
                </p>
                <p style={{ ...T.b, fontSize: 14, color: "#b0b0b0" }}>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
