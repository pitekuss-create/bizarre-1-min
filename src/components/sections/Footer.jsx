import { T, NEON } from "../../theme/tokens";

export default function Footer() {
  return (
    <footer className="bg-[#030303] pt-14 pb-8 px-9 border-t border-[#0e0e0e]">
      <div className="max-w-[1080px] mx-auto">
        <div className="grid gap-10 mb-11 grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
          <div>
            <p
              style={{
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                fontWeight: 800,
                fontSize: 20,
                color: NEON,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              ZzalZzal
            </p>
            <p style={{ ...T.b, fontSize: 12, color: "#2e2e2e", lineHeight: 2.1 }}>
              B급 게릴라 숏폼 콘텐츠 대행
              <br />
              소상공인 전용 · 정찰제
            </p>
          </div>
          <div>
            <p style={{ ...T.lbl, fontSize: 11, color: "#aaa", marginBottom: 14, display: "block" }}>
              CONTACT
            </p>
            <p style={{ ...T.b, fontSize: 12, color: "#aaa", lineHeight: 2.2 }}>
              kakao: @bizarreonemin
              <br />
              hello@bizarre1min.kr
              <br />
              운영시간: 평일 10–18시
            </p>
          </div>
          <div>
            <p style={{ ...T.lbl, fontSize: 11, color: "#aaa", marginBottom: 14, display: "block" }}>
              사업자 정보
            </p>
            <p style={{ ...T.b, fontSize: 11, color: "#888", lineHeight: 2.2 }}>
              상호: 채플린 공작소
              <br />
              사업자등록번호: 000-00-00000
              <br />
              대표자: 채플린
              <br />
              통신판매업신고: 제0000-서울-0000호
            </p>
          </div>
        </div>
        <div className="border-t border-[#0c0c0c] pt-6 flex flex-col gap-2">
          <div className="flex justify-between flex-wrap gap-2.5">
            <p style={{ ...T.b, fontSize: 12, color: "#1e1e1e" }} className="font-sans">
              © 2025 채플린 공작소. All rights reserved.
            </p>
            <p style={{ ...T.b, fontSize: 12, color: "#2a2a2a", fontStyle: "italic" }} className="font-sans">
              "진정성 있는 콘텐츠의 힘은 돈이다 — 채플린 공작소"
            </p>
          </div>
          <a
            href="https://forms.gle/가짜구글폼링크"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] transition-colors duration-200 text-[#ccc] hover:text-neon w-fit"
          >
            은밀히 참여할 크루모집 (시급 5만 원)
          </a>
        </div>
      </div>
    </footer>
  );
}
