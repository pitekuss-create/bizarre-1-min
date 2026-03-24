import { T, NEON } from "../../theme/tokens";

const HS = {
  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(36px, 7vw, 84px)",
  lineHeight: 1.28,
  letterSpacing: "0.06em",
  color: "#fff",
};

export default function HeroSection({ section2Ref }) {
  return (
    <section
      className="min-h-[92vh] flex items-center px-9 pt-20 pb-18"
      style={{
        background: "radial-gradient(ellipse 60% 36% at 50% 0%, rgba(57,255,20,0.06) 0%, transparent 70%), #000",
      }}
    >
      <div className="max-w-[1080px] mx-auto w-full">
        <div className="flex items-center gap-2.5 mb-8">
          <span
            className="animate-blink w-2 h-2 rounded-full inline-block"
            style={{
              width: 7,
              height: 7,
              background: NEON,
              boxShadow: `0 0 9px ${NEON}`,
            }}
          />
          <span style={{ ...T.lbl, fontSize: 11, color: NEON, letterSpacing: "0.22em" }}>
            채플린 공작소 × ZzalZzal
          </span>
        </div>

        <h1 style={{ ...HS, marginBottom: 6 }}>
          니가 못하는 <span style={{ color: NEON }}>미친 짓</span>,
        </h1>
        <h1 style={{ ...HS, marginBottom: 38 }}>
          <span style={{ color: NEON }}>내가</span> 대신 할게.
        </h1>

        <p
          style={{
            ...T.b,
            fontSize: "clamp(13px, 1.8vw, 17px)",
            color: "#b0b0b0",
            maxWidth: 540,
            marginBottom: 56,
          }}
        >
          1초면 넘기는 쓰레기 광고에 돈 쓰지 마세요.
          <br />
          <strong style={{ color: "#fff" }}>1분 동안 넋 놓고 보게 만드는 숏폼 소스,</strong>{" "}
          <span style={{ color: NEON, fontWeight: 700 }}>10만 원에 납품합니다.</span>
        </p>

        <div className="grid gap-5 max-w-[720px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          <div
            className="bg-[#111] rounded-lg overflow-hidden border border-[#1c1c1c] grayscale-[80%] brightness-50"
          >
            <div className="h-[170px] bg-[#181818] flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl opacity-30">😐</div>
                <p style={{ ...T.b, fontSize: 11, color: "#aaa", marginTop: 10 }}>
                  뻔한 체험단 리뷰 영상
                </p>
              </div>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <div>
                <p style={{ ...T.b, fontSize: 11, color: "#2e2e2e", marginBottom: 4 }}>기대 성과</p>
                <p style={{ ...T.h, fontSize: 20, color: "#2e2e2e" }}>조회수 100회</p>
              </div>
              <div
                style={{
                  background: "#1a1a1a",
                  padding: "6px 13px",
                  borderRadius: 4,
                  ...T.b,
                  fontSize: 11,
                  color: "#2e2e2e",
                }}
              >
                재미없어
              </div>
            </div>
          </div>

          <div
            onClick={() => section2Ref.current?.scrollIntoView({ behavior: "smooth" })}
            className="bg-[#111] rounded-lg overflow-hidden border-2 cursor-pointer transition-transform hover:scale-[1.025] hover:-rotate-[0.3deg] saturate-[160%]"
            style={{
              borderColor: NEON,
              boxShadow: `0 0 28px rgba(57,255,20,0.18)`,
              position: "relative",
            }}
          >
            <span
              className="absolute top-3 left-3 z-[2] text-xs font-black px-2 py-1 rounded-sm"
              style={{
                background: NEON,
                color: "#000",
                fontSize: 9,
                letterSpacing: "0.08em",
              }}
            >
              👆 클릭!
            </span>
            <div
              className="h-[170px] flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #001600, #003300)" }}
            >
              <div className="text-center">
                <div className="text-5xl">🌊🎂</div>
                <p
                  style={{
                    ...T.lbl,
                    fontSize: 11,
                    color: NEON,
                    marginTop: 10,
                    letterSpacing: "0.06em",
                  }}
                >
                  바닷속에서 롤케이크 먹기
                </p>
              </div>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <div>
                <p style={{ ...T.b, fontSize: 11, color: "#ccc", marginBottom: 4 }}>기대 성과</p>
                <p
                  style={{
                    ...T.h,
                    fontSize: 20,
                    color: NEON,
                    textShadow: `0 0 10px ${NEON}`,
                  }}
                >
                  조회수 100만 회
                </p>
              </div>
              <button
                style={{
                  background: NEON,
                  color: "#000",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: 4,
                  fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                  fontWeight: 900,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                이거!
              </button>
            </div>
          </div>
        </div>
        <p style={{ ...T.b, marginTop: 14, fontSize: 11, color: "#2a2a2a" }}>
          ↑ 오른쪽 카드를 클릭하면 서비스로 이동합니다
        </p>
      </div>
    </section>
  );
}
