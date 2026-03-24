import { useState, useEffect, useRef } from "react";
import {
  ShoppingCart, X, Eye, Download, Check, Play,
  ArrowLeft, Trash2, Upload, Settings, User,
} from "lucide-react";

/* ══════════════════════════════════════════════
   DESIGN TOKENS
══════════════════════════════════════════════ */
const NEON = "#39FF14";

// Typography presets — Noto Sans KR only, no Black Han Sans
const T = {
  h:   { fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800, letterSpacing: "0.06em",  lineHeight: 1.38 },
  b:   { fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, letterSpacing: "0.035em", lineHeight: 1.9  },
  lbl: { fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700, letterSpacing: "0.12em"  },
};

const fmt = (n) => "₩" + n.toLocaleString("ko-KR");

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const PRODUCTS = [
  { id: 1, cat: "F&B",      emoji: "🔥", badge: "BEST",    name: "[극한 맵부심] 에베레스트에서 불닭 먹기",    price: 120000, desc: "고산지대 5000m. 세상에서 제일 매운 식사.",          detail: "에베레스트 베이스캠프 인근 고산지대에서 실제 불닭볶음면을 섭취합니다. 고산 촬영 전문 크루 동행, 안전 가이드 준수. 대기 희박으로 더욱 빨개지는 얼굴이 핵심 포인트입니다." },
  { id: 2, cat: "F&B",      emoji: "🌊", badge: "인기폭발", name: "[수중 탐식] 바닷속에서 롤케이크 먹기",     price: 100000, desc: "스쿠버 장비 착용. 수심 5m. 롤케이크 한 입.",        detail: "스쿠버 장비를 착용한 채 수심 5m 바닷속에서 롤케이크를 먹습니다. 물속에서 퍼지는 크림의 비주얼, 물고기 반응까지. 전문 수중 촬영팀 포함." },
  { id: 3, cat: "패션/뷰티", emoji: "👗", badge: "NEW",     name: "[지하철 런웨이] 출근길 지하철 패션쇼",    price: 90000,  desc: "강남역 2호선 러시아워. 런웨이 BGM. 시선 강탈.",     detail: "출근 시간 지하철 한복판에서 런웨이 BGM과 함께 패션쇼. 주변 반응이 핵심. 사전 허가 취득, 민폐 없는 게릴라 촬영 전문팀 진행." },
  { id: 4, cat: "로컬 매장", emoji: "⛸️", badge: null,     name: "[도심 빙판] 홍대 한복판 아이스링크",       price: 150000, desc: "길거리 한복판 빙판 설치. 5분 간의 기적.",           detail: "홍대 번화가 한복판에 소형 아이스링크를 설치하고 5분간 운영합니다. 행인들의 경악과 호기심, 자발적 참여까지. 설치/철거 포함." },
  { id: 5, cat: "앱/서비스", emoji: "🤖", badge: "기술력",  name: "[AI 쌍둥이] AI 클론이 고객 응대하기",     price: 130000, desc: "내 얼굴 AI로 복제해서 앱 홍보. 미래에서 온 광고.",  detail: "대표님 얼굴을 AI로 복제해 앱 홍보 콘텐츠 제작. 실제 본인과 AI 클론의 대화 형식으로 제품을 홍보합니다. 딥페이크 윤리 가이드 준수." },
  { id: 6, cat: "F&B",      emoji: "🍜", badge: null,     name: "[중력 무시] 천장에 붙어서 라면 끓이기",    price: 140000, desc: "특수 세트 제작. 중력 역방향 라면 조리.",            detail: "특수 제작된 세트에서 중력을 무시하는 것처럼 천장에 붙어 라면을 끓이는 시뮬레이션. 특수효과와 촬영 기법으로 완성도 높은 비주얼 구현." },
  { id: 7, cat: "패션/뷰티", emoji: "✂️", badge: "감성폭발", name: "[풀밭 살롱] 잔디밭 헤어샵 오픈",          price: 85000,  desc: "공원 한복판 임시 미용실. 자연 배경 드라마틱.",      detail: "공원 잔디밭 한복판에 임시 미용실을 오픈합니다. 자연 배경과 대비되는 미용실 세팅의 부조화가 핵심. 실제 헤어 커트까지 진행 가능." },
  { id: 8, cat: "로컬 매장", emoji: "🌙", badge: null,     name: "[새벽 기습] 새벽 4시 팝업 오픈",          price: 110000, desc: "아무도 없는 새벽. 갑자기 등장하는 가게.",           detail: "새벽 4시, 아무도 없는 거리에 귀하의 가게가 갑자기 등장합니다. 새벽 배회자들의 실제 반응을 목격자 증언 형식으로 담습니다." },
  { id: 9, cat: "앱/서비스", emoji: "🎭", badge: "교묘함",  name: "[광고 거부] 광고인데 광고처럼 안 보이기",  price: 95000,  desc: "행인으로 위장. 우연한 척. 앱 설치 유도.",           detail: "일반 행인으로 위장한 배우가 우연히 귀하의 앱을 발견하는 척하며 자연스럽게 앱 장점을 소개합니다. 광고인지 모르게 보는 그 순간이 핵심." },
];

const FAQS = [
  { q: "우리 매장에 맞는 게 없을 땐 어떡하죠?",         a: "걱정 마세요. 상단 템플릿은 기본 아이디어일 뿐입니다. 결제 후 온보딩 폼에서 매장 키워드, 분위기, 금기사항을 입력하시면 저희 크리에이티브 팀이 맞춤 기획안을 48시간 내로 드립니다. 커스텀 기획비 추가 없음." },
  { q: "수정은 몇 번 되나요?",                         a: "컷 편집 수정은 2회 무료입니다. 단, 촬영 자체를 다시 해달라는 요청은 불가합니다. 기획 단계에서 꼼꼼하게 확인하시는 걸 권장드립니다." },
  { q: "제품을 어디로 보내야 하나요?",                  a: "결제 완료 후 카카오톡으로 발송 주소를 안내드립니다. 제품 수령 확인 후 D+7일 영업일에 mp4 파일을 전달합니다." },
  { q: "영상 저작권은 누구 것인가요?",                  a: "납품 완료 시 모든 저작권은 의뢰인에게 귀속됩니다. 포트폴리오 목적 사용 원치 않으시면 별도 요청 주시면 됩니다." },
  { q: "정말 100만 뷰가 보장되나요?",                   a: "보장하지 않습니다. 그런 말 하는 곳은 사기입니다. 저희가 보장하는 건 단 하나, 적어도 넘기지 않을 1분입니다." },
];

const INIT_ORDERS = [
  { id: "BZ-001", product: "[극한 맵부심] 에베레스트에서 불닭 먹기",  price: 120000, date: "2025-01-15", status: "completed",   file: "bz001_final.mp4" },
  { id: "BZ-002", product: "[수중 탐식] 바닷속에서 롤케이크 먹기",    price: 100000, date: "2025-01-20", status: "in_progress" },
  { id: "BZ-003", product: "[AI 쌍둥이] AI 클론이 고객 응대하기",    price: 130000, date: "2025-01-25", status: "pending" },
];

const CATEGORIES = ["전체", "F&B", "패션/뷰티", "로컬 매장", "앱/서비스"];

/* ══════════════════════════════════════════════
   GLOBAL STYLE INJECTION
══════════════════════════════════════════════ */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #000; color: #fff; font-family: 'Noto Sans KR', sans-serif; -webkit-font-smoothing: antialiased; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0a0a0a; }
  ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 2px; }
  input, textarea, select { font-family: 'Noto Sans KR', sans-serif; }
  input::placeholder, textarea::placeholder { color: #3a3a3a; }
  input:focus, textarea:focus { border-color: #39FF14 !important; outline: none; }
  select:focus { outline: none; }
  @keyframes ticker   { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes blink    { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
  @keyframes toastIn  { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes drawerIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
  .ticker-anim { animation: ticker 26s linear infinite; }
  .blink-dot   { animation: blink  2s  infinite; }
  .toast-anim  { animation: toastIn 0.28s ease forwards; }
`;

/* ══════════════════════════════════════════════
   SHARED ATOMS
══════════════════════════════════════════════ */

/** Status badge for order state */
const StatusBadge = ({ status }) => {
  const MAP = {
    pending:     { label: "접수 대기", bg: "#1c1400", color: "#FFD060", border: "#5a4200" },
    in_progress: { label: "제작 중",   bg: "#001633", color: "#5aaeff", border: "#003366" },
    completed:   { label: "납품 완료", bg: "#001a00", color: NEON,      border: "#003300" },
  };
  const s = MAP[status] ?? MAP.pending;
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 3,
      letterSpacing: "0.08em", whiteSpace: "nowrap",
      fontFamily: "'Noto Sans KR', sans-serif",
    }}>
      {s.label}
    </span>
  );
};

/** Reusable navigation back-bar */
const NavBar = ({ label, onBack, right }) => (
  <nav style={{
    borderBottom: "1px solid #1a1a1a", padding: "0 36px", height: 58,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    background: "#000", position: "sticky", top: 0, zIndex: 200,
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: "#666", cursor: "pointer",
        display: "flex", alignItems: "center", gap: 8,
        ...T.b, fontSize: 14,
      }}>
        <ArrowLeft size={15} /> 돌아가기
      </button>
      <span style={{ color: "#2a2a2a" }}>／</span>
      <span style={{ ...T.lbl, fontSize: 12, color: "#444" }}>{label}</span>
    </div>
    {right}
  </nav>
);

/** Neon / Ghost button */
const NeonBtn = ({ children, onClick, outline = false, style: sx = {}, disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      background: outline ? "transparent" : NEON,
      color: outline ? NEON : "#000",
      border: `1px solid ${NEON}`,
      padding: "10px 22px", borderRadius: 6, cursor: disabled ? "default" : "pointer",
      ...T.lbl, fontSize: 13, transition: "all 0.18s", opacity: disabled ? 0.5 : 1,
      display: "flex", alignItems: "center", gap: 6,
      ...sx,
    }}
  >
    {children}
  </button>
);

/* ══════════════════════════════════════════════
   CART DRAWER
══════════════════════════════════════════════ */
function CartDrawer({ cart, open, onClose, removeFromCart, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
            zIndex: 900, backdropFilter: "blur(3px)",
          }}
        />
      )}

      {/* Drawer panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 420,
        background: "#0e0e0e", borderLeft: "1px solid #1e1e1e",
        zIndex: 1000, display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.34s cubic-bezier(0.23, 1, 0.32, 1)",
      }}>
        {/* Header */}
        <div style={{
          padding: "20px 28px", borderBottom: "1px solid #1a1a1a",
          display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0,
        }}>
          <span style={{ ...T.lbl, fontSize: 16, color: "#fff", letterSpacing: "0.08em" }}>
            장바구니 ({cart.length})
          </span>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "#555", cursor: "pointer", padding: 4 }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Item list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 28px" }}>
          {cart.length === 0 ? (
            <p style={{ ...T.b, fontSize: 14, color: "#444", textAlign: "center", padding: "64px 0" }}>
              장바구니가 비어있습니다.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartId}
                style={{
                  display: "flex", gap: 14, padding: "16px 0",
                  borderBottom: "1px solid #161616", alignItems: "flex-start",
                }}
              >
                <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1.2 }}>{item.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ ...T.b, fontSize: 13, color: "#ccc", lineHeight: 1.6, marginBottom: 8 }}>
                    {item.name}
                  </p>
                  <p style={{ ...T.lbl, fontSize: 16, color: NEON, letterSpacing: "0.03em" }}>
                    {fmt(item.price)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.cartId)}
                  style={{ background: "none", border: "none", color: "#3a3a3a", cursor: "pointer", padding: 4 }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{
            padding: "20px 28px", borderTop: "1px solid #1a1a1a",
            background: "#090909", flexShrink: 0,
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16,
            }}>
              <span style={{ ...T.lbl, fontSize: 13, color: "#666" }}>합계</span>
              <span style={{ ...T.h, fontSize: 24, color: NEON, letterSpacing: "0.03em" }}>
                {fmt(total)}
              </span>
            </div>
            <button
              onClick={() => onCheckout(cart[0])}
              style={{
                width: "100%", background: NEON, color: "#000", border: "none",
                padding: "15px 0", ...T.lbl, fontSize: 15, cursor: "pointer",
                borderRadius: 8, letterSpacing: "0.06em",
              }}
            >
              결제 및 폼 작성하기 →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════
   PRODUCT DETAIL MODAL
══════════════════════════════════════════════ */
function ProductModal({ product, onClose, onAdd }) {
  const INCLUDES = ["기획 및 시나리오 작성", "촬영 스태프 및 장비 일체", "편집 및 후반 작업", "mp4 최종 파일 납품"];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)",
        zIndex: 800, display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24, backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#111", border: "1px solid #2a2a2a", borderRadius: 12,
          width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto",
        }}
      >
        {/* Fake video player */}
        <div style={{
          background: "#090909", height: 240, display: "flex", alignItems: "center",
          justifyContent: "center", flexDirection: "column", gap: 14,
          borderRadius: "12px 12px 0 0", position: "relative", borderBottom: "1px solid #1a1a1a",
        }}>
          <span style={{ position: "absolute", top: 14, left: 16, fontSize: 36 }}>{product.emoji}</span>
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.6)",
              border: "1px solid #333", borderRadius: "50%", width: 32, height: 32,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#888",
            }}
          >
            <X size={14} />
          </button>
          <div style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "rgba(57,255,20,0.08)", border: `2px solid ${NEON}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Play size={24} color={NEON} fill={NEON} />
          </div>
          <span style={{ ...T.lbl, fontSize: 11, color: "#333" }}>미리보기 영상</span>
        </div>

        {/* Body */}
        <div style={{ padding: "26px 30px" }}>
          {/* Badges */}
          <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
            {product.badge && (
              <span style={{
                background: NEON, color: "#000", fontSize: 10, fontWeight: 900,
                padding: "2px 9px", borderRadius: 2, letterSpacing: "0.08em",
              }}>
                {product.badge}
              </span>
            )}
            <span style={{
              border: `1px solid ${NEON}`, color: NEON, fontSize: 10, fontWeight: 700,
              padding: "2px 9px", borderRadius: 2, letterSpacing: "0.08em",
            }}>
              {product.cat}
            </span>
          </div>

          <h2 style={{ ...T.h, fontSize: 18, color: "#fff", marginBottom: 12 }}>{product.name}</h2>
          <p style={{ ...T.b, fontSize: 14, color: "#777", marginBottom: 24 }}>{product.detail}</p>

          {/* Includes */}
          <div style={{
            background: "#0d0d0d", borderRadius: 8, padding: "16px 20px",
            marginBottom: 26, border: "1px solid #1a1a1a",
          }}>
            <p style={{ ...T.lbl, fontSize: 11, color: "#444", marginBottom: 12 }}>포함 사항</p>
            {INCLUDES.map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                <Check size={13} color={NEON} />
                <span style={{ ...T.b, fontSize: 13, color: "#aaa" }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Price + CTA */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ ...T.h, fontSize: 26, color: NEON, letterSpacing: "0.03em" }}>
              {fmt(product.price)}
            </span>
            <button
              onClick={() => { onAdd(product); onClose(); }}
              style={{
                background: NEON, color: "#000", border: "none",
                padding: "12px 26px", ...T.lbl, fontSize: 14,
                cursor: "pointer", borderRadius: 8, letterSpacing: "0.05em",
              }}
            >
              🛒 장바구니 담기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   CHECKOUT & ONBOARDING FORM
══════════════════════════════════════════════ */
function CheckoutForm({ product, onBack, onComplete, showToast }) {
  const [form, setForm] = useState({ brand: "", category: "", contact: "", address: "", memo: "" });
  const [paying, setPaying] = useState(false);
  const [done, setDone]     = useState(false);

  const inputStyle = {
    width: "100%", background: "#111", border: "1px solid #242424", color: "#fff",
    padding: "13px 16px", borderRadius: 6, ...T.b, fontSize: 14, lineHeight: 1.6,
  };

  const handleSubmit = () => {
    if (!form.brand || !form.contact || !form.address) {
      showToast("⚠️ 브랜드명, 연락처, 주소는 필수입니다.");
      return;
    }
    setPaying(true);
    setTimeout(() => { setPaying(false); setDone(true); }, 1400);
    setTimeout(() => onComplete(form), 2800);
  };

  const FIELDS = [
    { key: "brand",    label: "브랜드명 / 상호 *",                ph: "예: 홍길동 치킨" },
    { key: "category", label: "업종 / 카테고리",                   ph: "예: 치킨, 카페, 앱 서비스" },
    { key: "contact",  label: "연락처 (카카오 ID 또는 전화번호) *",  ph: "예: @kakao_id 또는 010-1234-5678" },
    { key: "address",  label: "제품 발송 주소 *",                  ph: "예: 서울시 강남구 테헤란로 00길 00" },
  ];

  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>
      <NavBar label="결제 및 의뢰서 작성" onBack={onBack} />

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "52px 36px" }}>
        <h1 style={{ ...T.h, fontSize: 30, color: "#fff", marginBottom: 10 }}>결제 및 의뢰서 작성</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#555", marginBottom: 44 }}>
          정확한 정보를 입력해주시면 기획안 수립에 바로 활용됩니다.
        </p>

        {/* Selected product preview */}
        <div style={{
          background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: 8,
          padding: "18px 24px", marginBottom: 40,
        }}>
          <p style={{ ...T.lbl, fontSize: 11, color: "#444", marginBottom: 12 }}>선택하신 상품</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 30 }}>{product?.emoji}</span>
              <p style={{ ...T.b, fontSize: 14, color: "#ddd", lineHeight: 1.55 }}>{product?.name}</p>
            </div>
            <span style={{ ...T.h, fontSize: 20, color: NEON, letterSpacing: "0.03em", flexShrink: 0 }}>
              {fmt(product?.price ?? 0)}
            </span>
          </div>
        </div>

        {/* Form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label style={{ ...T.lbl, fontSize: 12, color: "#555", display: "block", marginBottom: 10 }}>
                {f.label}
              </label>
              <input
                type="text"
                placeholder={f.ph}
                value={form[f.key]}
                onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                style={inputStyle}
              />
            </div>
          ))}
          <div>
            <label style={{ ...T.lbl, fontSize: 12, color: "#555", display: "block", marginBottom: 10 }}>
              추가 요청사항 / 금기사항
            </label>
            <textarea
              placeholder="예: 경쟁사 언급 금지, 반드시 포함할 키워드 등"
              value={form.memo}
              onChange={(e) => setForm((p) => ({ ...p, memo: e.target.value }))}
              style={{ ...inputStyle, height: 100, resize: "vertical" }}
            />
          </div>
        </div>

        {/* Pay button */}
        <button
          onClick={handleSubmit}
          disabled={paying || done}
          style={{
            marginTop: 42, width: "100%",
            background: done ? "#0d2200" : paying ? "#1a3000" : NEON,
            color: done || paying ? NEON : "#000",
            border: done || paying ? `1px solid ${NEON}` : "none",
            padding: "17px 0", ...T.lbl, fontSize: 16,
            cursor: paying || done ? "default" : "pointer",
            borderRadius: 8, letterSpacing: "0.06em", transition: "all 0.3s",
          }}
        >
          {done    ? "✅ 결제 완료! 잠시 후 이동합니다…"
           : paying ? "처리 중…"
           : `💳 ${fmt(product?.price ?? 0)} 결제하기`}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ADVERTISER MY PAGE
══════════════════════════════════════════════ */
function MyPage({ orders, onBack }) {
  const stats = [
    { label: "총 주문",   val: `${orders.length}건` },
    { label: "제작 중",   val: `${orders.filter((o) => o.status === "in_progress").length}건` },
    { label: "납품 완료", val: `${orders.filter((o) => o.status === "completed").length}건` },
    { label: "총 결제액", val: fmt(orders.reduce((s, o) => s + o.price, 0)) },
  ];

  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>
      <NavBar
        label="광고주 마이페이지"
        onBack={onBack}
        right={
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <User size={14} color="#555" />
            <span style={{ ...T.lbl, fontSize: 12, color: "#555" }}>내 계정</span>
          </div>
        }
      />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "52px 36px" }}>
        <h1 style={{ ...T.h, fontSize: 30, color: "#fff", marginBottom: 10 }}>마이페이지</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#555", marginBottom: 44 }}>주문 내역과 납품 현황을 확인하세요.</p>

        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 52 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", borderRadius: 8, padding: "20px 22px" }}>
              <p style={{ ...T.lbl, fontSize: 11, color: "#444", marginBottom: 10 }}>{s.label}</p>
              <p style={{ ...T.h, fontSize: 22, color: "#fff", letterSpacing: "0.03em" }}>{s.val}</p>
            </div>
          ))}
        </div>

        {/* Orders */}
        <h2 style={{ ...T.h, fontSize: 19, color: "#fff", marginBottom: 22 }}>주문 내역</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {orders.map((order) => (
            <div key={order.id} style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", borderRadius: 8, padding: "22px 26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                    <span style={{ ...T.lbl, fontSize: 11, color: "#3a3a3a" }}>{order.id}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <p style={{ ...T.b, fontSize: 14, color: "#ddd", lineHeight: 1.55, marginBottom: 6 }}>{order.product}</p>
                  <p style={{ ...T.b, fontSize: 12, color: "#444" }}>주문일: {order.date}</p>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ ...T.h, fontSize: 18, color: NEON, letterSpacing: "0.03em", marginBottom: 12 }}>
                    {fmt(order.price)}
                  </p>
                  {order.status === "completed" && order.file && (
                    <NeonBtn outline style={{ padding: "7px 14px", fontSize: 12 }}>
                      <Download size={13} /> mp4 다운로드
                    </NeonBtn>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ADMIN DASHBOARD
══════════════════════════════════════════════ */
function AdminDashboard({ orders, setOrders, onBack }) {
  const [uploadTarget, setUploadTarget] = useState(null);

  const STATUS_OPTIONS = [
    { v: "pending",     l: "접수 대기" },
    { v: "in_progress", l: "제작 중" },
    { v: "completed",   l: "납품 완료" },
  ];

  const summary = [
    { label: "전체 주문",  val: orders.length },
    { label: "접수 대기",  val: orders.filter((o) => o.status === "pending").length },
    { label: "제작 중",    val: orders.filter((o) => o.status === "in_progress").length },
    { label: "납품 완료",  val: orders.filter((o) => o.status === "completed").length },
  ];

  const changeStatus = (id, status) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>
      <NavBar
        label="관리자 대시보드"
        onBack={onBack}
        right={
          <span style={{
            background: "rgba(57,255,20,0.1)", border: `1px solid ${NEON}`,
            color: NEON, fontSize: 11, fontWeight: 700, padding: "4px 14px",
            borderRadius: 3, letterSpacing: "0.14em",
          }}>
            ADMIN
          </span>
        }
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 36px" }}>
        <h1 style={{ ...T.h, fontSize: 30, color: "#fff", marginBottom: 10 }}>관리자 대시보드</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#555", marginBottom: 44 }}>
          주문 상태를 관리하고 완성된 영상 파일을 업로드하세요.
        </p>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 52 }}>
          {summary.map((s) => (
            <div key={s.label} style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", borderRadius: 8, padding: "20px 22px" }}>
              <p style={{ ...T.lbl, fontSize: 11, color: "#444", marginBottom: 10 }}>{s.label}</p>
              <p style={{ ...T.h, fontSize: 30, color: "#fff", letterSpacing: "0.02em" }}>{s.val}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <h2 style={{ ...T.h, fontSize: 19, color: "#fff", marginBottom: 22 }}>주문 목록</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 740 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1e1e1e" }}>
                {["주문 번호", "상품명", "금액", "주문일", "상태 관리", "파일 업로드"].map((h) => (
                  <th key={h} style={{
                    ...T.lbl, fontSize: 11, color: "#444",
                    padding: "12px 18px", textAlign: "left", whiteSpace: "nowrap",
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ borderBottom: "1px solid #111" }}>
                  <td style={{ padding: "18px 18px", ...T.b, fontSize: 13, color: "#666", whiteSpace: "nowrap" }}>
                    {order.id}
                  </td>
                  <td style={{ padding: "18px 18px", ...T.b, fontSize: 13, color: "#ddd", lineHeight: 1.55, maxWidth: 240 }}>
                    {order.product}
                  </td>
                  <td style={{ padding: "18px 18px", ...T.lbl, fontSize: 14, color: NEON, whiteSpace: "nowrap", letterSpacing: "0.03em" }}>
                    {fmt(order.price)}
                  </td>
                  <td style={{ padding: "18px 18px", ...T.b, fontSize: 13, color: "#555", whiteSpace: "nowrap" }}>
                    {order.date}
                  </td>
                  <td style={{ padding: "18px 18px", whiteSpace: "nowrap" }}>
                    <select
                      value={order.status}
                      onChange={(e) => changeStatus(order.id, e.target.value)}
                      style={{
                        background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#fff",
                        padding: "7px 12px", borderRadius: 4,
                        fontFamily: "'Noto Sans KR', sans-serif", fontSize: 12,
                        letterSpacing: "0.04em", cursor: "pointer",
                      }}
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <option key={o.v} value={o.v}>{o.l}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: "18px 18px" }}>
                    <button
                      onClick={() => setUploadTarget((t) => (t === order.id ? null : order.id))}
                      style={{
                        display: "flex", alignItems: "center", gap: 6,
                        background: "transparent", border: "1px solid #2a2a2a", color: "#666",
                        padding: "7px 14px", borderRadius: 4, cursor: "pointer",
                        fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700, fontSize: 12,
                        letterSpacing: "0.05em", whiteSpace: "nowrap", transition: "all 0.2s",
                      }}
                    >
                      <Upload size={13} /> 파일 업로드
                    </button>
                    {uploadTarget === order.id && (
                      <div style={{
                        marginTop: 8, background: "#0d0d0d",
                        border: "1px dashed #2e2e2e", borderRadius: 4,
                        padding: "12px 16px", ...T.b, fontSize: 12, color: "#444",
                        textAlign: "center", lineHeight: 1.8,
                      }}>
                        mp4 파일을 드래그하거나<br />클릭하여 업로드
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   LANDING PAGE
══════════════════════════════════════════════ */
function LandingPage({ onAddToCart, onViewDetail, cartCount, onOpenCart, onViewMyPage, onViewAdmin }) {
  const [activeCat, setActiveCat] = useState("전체");
  const [openFaq,   setOpenFaq]   = useState(null);
  const section2Ref = useRef(null);

  const filtered =
    activeCat === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCat);

  /* ── Hero headline style (no Black Han Sans) ── */
  const HS = {
    fontFamily: "'Noto Sans KR', sans-serif",
    fontWeight: 800,
    fontSize: "clamp(36px, 7vw, 84px)",
    lineHeight: 1.28,
    letterSpacing: "0.06em",
    color: "#fff",
  };

  return (
    <div>
      {/* ── TOP NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 200, background: "rgba(0,0,0,0.96)",
        borderBottom: "1px solid #1a1a1a", backdropFilter: "blur(8px)",
        padding: "0 36px", display: "flex", alignItems: "center",
        justifyContent: "space-between", height: 58,
      }}>
        <span style={{ ...T.lbl, fontSize: 16, color: NEON, letterSpacing: "0.12em" }}>BIZARRE 1-MIN</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {[
            { label: "마이페이지", action: onViewMyPage },
            { label: "관리자",     action: onViewAdmin  },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              style={{
                background: "none", border: "1px solid #222", color: "#777",
                padding: "7px 16px", borderRadius: 4, cursor: "pointer",
                fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                fontSize: 12, letterSpacing: "0.06em", transition: "all 0.2s",
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={onOpenCart}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: NEON, border: "none", color: "#000",
              padding: "8px 18px", borderRadius: 6, cursor: "pointer",
              fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
              fontSize: 12, letterSpacing: "0.06em",
            }}
          >
            <ShoppingCart size={14} />
            장바구니 {cartCount > 0 ? `(${cartCount})` : ""}
          </button>
        </div>
      </nav>

      {/* ── TICKER ── */}
      <div style={{
        overflow: "hidden", whiteSpace: "nowrap",
        borderTop: `1px solid ${NEON}`, borderBottom: `1px solid ${NEON}`,
        padding: "8px 0", background: "#000",
      }}>
        <span className="ticker-anim" style={{ display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: NEON }}>
          {"바이럴 콘텐츠 전문 · BIZARRE 1-MIN · 10만원에 1분짜리 미친 짓 · 소상공인 전용 · 7일 납품 보장 · 정찰제 · 숨겨진 비용 없음 ·   ".repeat(4)}
        </span>
      </div>

      {/* ══ SECTION 1 : HERO ══ */}
      <section style={{
        minHeight: "92vh", display: "flex", alignItems: "center",
        background: "radial-gradient(ellipse 60% 36% at 50% 0%, rgba(57,255,20,0.06) 0%, transparent 70%), #000",
        padding: "80px 36px 72px",
      }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", width: "100%" }}>
          {/* Label */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
            <span className="blink-dot" style={{
              width: 7, height: 7, borderRadius: "50%",
              background: NEON, boxShadow: `0 0 9px ${NEON}`, display: "inline-block",
            }} />
            <span style={{ ...T.lbl, fontSize: 11, color: NEON, letterSpacing: "0.22em" }}>
              채플린 공작소 × BIZARRE 1-MIN
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ ...HS, marginBottom: 6 }}>
            니가 못하는 <span style={{ color: NEON }}>미친 짓</span>,
          </h1>
          <h1 style={{ ...HS, marginBottom: 38 }}>
            <span style={{ color: NEON }}>내가</span> 대신 할게.
          </h1>

          {/* Sub */}
          <p style={{ ...T.b, fontSize: "clamp(13px, 1.8vw, 17px)", color: "#888", maxWidth: 540, marginBottom: 56 }}>
            1초면 넘기는 쓰레기 광고에 돈 쓰지 마세요.<br />
            <strong style={{ color: "#fff" }}>1분 동안 넋 놓고 보게 만드는 숏폼 소스,</strong>{" "}
            <span style={{ color: NEON, fontWeight: 700 }}>10만 원에 납품합니다.</span>
          </p>

          {/* A/B Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22, maxWidth: 720 }}>
            {/* Card A — dull */}
            <div style={{
              background: "#111", borderRadius: 8, overflow: "hidden",
              border: "1px solid #1c1c1c", filter: "grayscale(80%) brightness(0.5)",
            }}>
              <div style={{ height: 170, background: "#181818", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 44, opacity: 0.3 }}>😐</div>
                  <p style={{ ...T.b, fontSize: 11, color: "#444", marginTop: 10 }}>뻔한 체험단 리뷰 영상</p>
                </div>
              </div>
              <div style={{ padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ ...T.b, fontSize: 11, color: "#2e2e2e", marginBottom: 4 }}>기대 성과</p>
                  <p style={{ ...T.h, fontSize: 20, color: "#2e2e2e" }}>조회수 100회</p>
                </div>
                <div style={{ background: "#1a1a1a", padding: "6px 13px", borderRadius: 4, ...T.b, fontSize: 11, color: "#2e2e2e" }}>
                  재미없어
                </div>
              </div>
            </div>

            {/* Card B — vivid + clickable */}
            <div
              onClick={() => section2Ref.current?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "#111", borderRadius: 8, overflow: "hidden",
                border: `2px solid ${NEON}`, boxShadow: `0 0 28px rgba(57,255,20,0.18)`,
                cursor: "pointer", transition: "transform 0.2s", position: "relative",
                filter: "saturate(160%)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.025) rotate(-0.3deg)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span style={{
                position: "absolute", top: 11, left: 11, zIndex: 2,
                background: NEON, color: "#000", fontSize: 9, fontWeight: 900,
                padding: "3px 8px", borderRadius: 2, letterSpacing: "0.08em",
              }}>
                👆 클릭!
              </span>
              <div style={{ height: 170, background: "linear-gradient(135deg, #001600, #003300)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 50 }}>🌊🎂</div>
                  <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginTop: 10, letterSpacing: "0.06em" }}>바닷속에서 롤케이크 먹기</p>
                </div>
              </div>
              <div style={{ padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ ...T.b, fontSize: 11, color: "#555", marginBottom: 4 }}>기대 성과</p>
                  <p style={{ ...T.h, fontSize: 20, color: NEON, textShadow: `0 0 10px ${NEON}` }}>조회수 100만 회</p>
                </div>
                <button style={{
                  background: NEON, color: "#000", border: "none",
                  padding: "8px 16px", borderRadius: 4,
                  fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 900, fontSize: 13, cursor: "pointer",
                }}>
                  이거!
                </button>
              </div>
            </div>
          </div>
          <p style={{ ...T.b, marginTop: 14, fontSize: 11, color: "#2a2a2a" }}>↑ 오른쪽 카드를 클릭하면 서비스로 이동합니다</p>
        </div>
      </section>

      {/* ══ SECTION 2 : PROBLEM & SOLUTION ══ */}
      <section ref={section2Ref} style={{ background: "#060606", padding: "96px 36px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 20 }}>PROBLEM → SOLUTION</p>
          <h2 style={{ ...T.h, fontSize: "clamp(22px, 4.5vw, 50px)", marginBottom: 52 }}>
            사장님이 직접 하기엔 <span style={{ color: NEON }}>부끄럽고,</span><br />
            인플루언서 부르기엔{" "}
            <span style={{ textDecoration: "line-through", color: "#2a2a2a" }}>돈 아깝죠?</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { emoji: "🧠", title: "기획?",               body: "우리가 합니다. 트렌드 분석부터 시나리오 작성까지. 사장님 아이디어 없어도 됩니다.",     hi: false },
              { emoji: "😅", title: "수치스러운 알바생 섭외?", body: "우리가 합니다. 섭외, 계약서, 현장 스태프 관리까지 전부 포함입니다.",            hi: false },
              { emoji: "📱", title: "사장님은 딱 하나만 하세요.", body: "완성된 영상 파일 받아서 올리기. 그게 끝입니다. 진짜로요.",                hi: true  },
            ].map((item) => (
              <div key={item.title} style={{
                display: "flex", gap: 20, padding: "24px 28px", background: "#0d0d0d",
                borderRadius: 8, border: `1px solid ${item.hi ? "rgba(57,255,20,0.25)" : "#1c1c1c"}`,
              }}>
                <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1.3 }}>{item.emoji}</span>
                <div>
                  <p style={{ ...T.h, fontSize: 17, color: item.hi ? NEON : "#fff", marginBottom: 8 }}>
                    {item.hi && "✓ "}{item.title}
                  </p>
                  <p style={{ ...T.b, fontSize: 14, color: "#6a6a6a" }}>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECTION 3 : MENU BOARD ══ */}
      <section style={{ background: "#000", padding: "96px 36px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 34 }}>
            <div>
              <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 14 }}>MENU BOARD</p>
              <h2 style={{ ...T.h, fontSize: "clamp(24px, 4.8vw, 52px)" }}>
                기상천외 <span style={{ color: NEON }}>콘텐츠 메뉴판</span>
              </h2>
            </div>
            <p style={{ ...T.b, fontSize: 13, color: "#444" }}>장바구니 {cartCount}개</p>
          </div>

          {/* Category filter */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 36 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                style={{
                  background: "transparent",
                  border: `1px solid ${activeCat === cat ? NEON : "#242424"}`,
                  color: activeCat === cat ? NEON : "#555",
                  padding: "8px 18px", borderRadius: 4, cursor: "pointer",
                  fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                  fontSize: 12, letterSpacing: "0.06em", transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 20 }}>
            {filtered.map((product) => (
              <div
                key={product.id}
                style={{
                  background: "#0d0d0d", border: "1px solid #1c1c1c",
                  borderRadius: 8, overflow: "hidden", transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = NEON;
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(57,255,20,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#1c1c1c";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Thumbnail */}
                <div style={{ height: 158, background: "#111", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative" }}>
                  {product.emoji}
                  {product.badge && (
                    <span style={{ position: "absolute", top: 11, right: 11, background: NEON, color: "#000", fontSize: 9, fontWeight: 900, padding: "2px 8px", borderRadius: 2, letterSpacing: "0.08em" }}>
                      {product.badge}
                    </span>
                  )}
                  <span style={{ position: "absolute", bottom: 10, left: 12, border: `1px solid ${NEON}`, color: NEON, fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 2, letterSpacing: "0.08em" }}>
                    {product.cat}
                  </span>
                </div>

                {/* Body */}
                <div style={{ padding: "20px 20px 16px" }}>
                  <h3 style={{ ...T.h, fontSize: 14, color: "#fff", lineHeight: 1.6, marginBottom: 8 }}>
                    {product.name}
                  </h3>
                  <p style={{ ...T.b, fontSize: 12, color: "#555", marginBottom: 16 }}>{product.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: "1px solid #181818" }}>
                    <span style={{ ...T.h, fontSize: 22, color: NEON, letterSpacing: "0.03em" }}>
                      {fmt(product.price)}
                    </span>
                    <div style={{ display: "flex", gap: 7 }}>
                      <button
                        onClick={() => onViewDetail(product)}
                        style={{
                          background: "transparent", border: `1px solid ${NEON}`, color: NEON,
                          padding: "7px 12px", borderRadius: 4, cursor: "pointer",
                          fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                          fontSize: 11, letterSpacing: "0.05em",
                          display: "flex", alignItems: "center", gap: 5,
                        }}
                      >
                        <Eye size={12} /> 상세
                      </button>
                      <button
                        onClick={() => onAddToCart(product)}
                        style={{
                          background: NEON, color: "#000", border: "none",
                          padding: "7px 13px", borderRadius: 4, cursor: "pointer",
                          fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 900,
                          fontSize: 11, letterSpacing: "0.05em",
                          display: "flex", alignItems: "center", gap: 5,
                        }}
                      >
                        <ShoppingCart size={12} /> 담기
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECTION 4 : HOW IT WORKS ══ */}
      <section style={{ background: "#050505", padding: "96px 36px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 20 }}>HOW IT WORKS</p>
          <h2 style={{ ...T.h, fontSize: "clamp(24px, 4.8vw, 52px)", marginBottom: 56 }}>
            딱 <span style={{ color: NEON }}>3단계</span>입니다.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 22 }}>
            {[
              { num: "01", icon: "🎬", title: "템플릿 결제",      body: "메뉴판에서 원하는 미친 짓 고르고 결제. 결제 후 온보딩 폼으로 브랜드 정보를 입력해주세요." },
              { num: "02", icon: "📦", title: "제품 발송",        body: "가이드에 따라 제품만 택배로 보내주세요. 현장 세팅, 소품 구매, 알바 섭외는 전부 저희가 합니다." },
              { num: "03", icon: "⚡", title: "7일 뒤 영상 수령",  body: "mp4 파일로 카카오톡 전송. 유튜브 쇼츠, 인스타 릴스에 바로 올리시면 됩니다." },
            ].map((step) => (
              <div key={step.num} style={{ background: "#090909", border: "1px solid #1c1c1c", borderRadius: 8, padding: "34px 28px", overflow: "hidden" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                  <span style={{ fontSize: 28 }}>{step.icon}</span>
                  <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800, fontSize: 52, color: "rgba(57,255,20,0.08)", lineHeight: 1 }}>
                    {step.num}
                  </span>
                </div>
                <h3 style={{ ...T.h, fontSize: 17, color: "#fff", marginBottom: 12 }}>{step.title}</h3>
                <p style={{ ...T.b, fontSize: 13, color: "#606060" }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECTION 5 : FAQ ══ */}
      <section style={{ background: "#000", padding: "96px 36px" }}>
        <div style={{ maxWidth: 740, margin: "0 auto" }}>
          <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 20 }}>FAQ</p>
          <h2 style={{ ...T.h, fontSize: "clamp(24px, 4.8vw, 52px)", marginBottom: 56 }}>
            그래도 <span style={{ color: NEON }}>궁금하죠?</span>
          </h2>
          <div>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderBottom: "1px solid #181818" }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%", background: "none", border: "none", color: "#fff",
                    cursor: "pointer", display: "flex", justifyContent: "space-between",
                    alignItems: "center", padding: "22px 0", gap: 16, textAlign: "left",
                    fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
                    fontSize: 15, letterSpacing: "0.05em", lineHeight: 1.55,
                  }}
                >
                  <span>{faq.q}</span>
                  <span style={{ color: NEON, flexShrink: 0, fontSize: 22, lineHeight: 1 }}>
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>
                {openFaq === i && (
                  <p style={{ ...T.b, fontSize: 14, color: "#666", paddingBottom: 22 }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <div style={{ background: NEON, padding: "68px 36px", textAlign: "center" }}>
        <h2 style={{ ...T.h, fontSize: "clamp(22px, 4.2vw, 46px)", color: "#000", marginBottom: 14 }}>
          지금 바로 첫 번째 미친 짓, 시작하세요.
        </h2>
        <p style={{ fontFamily: "'Noto Sans KR', sans-serif", fontSize: 15, letterSpacing: "0.05em", color: "rgba(0,50,0,0.65)", marginBottom: 32 }}>
          정찰제 · 숨겨진 비용 없음 · 7일 납품 보장
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            background: "#000", color: NEON, border: "2px solid #000",
            padding: "15px 48px", fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 900, fontSize: 16, cursor: "pointer", borderRadius: 8,
            letterSpacing: "0.06em",
          }}
        >
          메뉴판 보러가기 →
        </button>
      </div>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#030303", padding: "56px 36px 34px", borderTop: "1px solid #0e0e0e" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 40, marginBottom: 44 }}>
            <div>
              <p style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 800, fontSize: 20, color: NEON, letterSpacing: "0.1em", marginBottom: 12 }}>BIZARRE 1-MIN</p>
              <p style={{ ...T.b, fontSize: 12, color: "#2e2e2e", lineHeight: 2.1 }}>B급 게릴라 숏폼 콘텐츠 대행<br />소상공인 전용 · 정찰제</p>
            </div>
            <div>
              <p style={{ ...T.lbl, fontSize: 11, color: "#555", marginBottom: 14, display: "block" }}>CONTACT</p>
              <p style={{ ...T.b, fontSize: 12, color: "#2e2e2e", lineHeight: 2.2 }}>
                kakao: @bizarreonemin<br />hello@bizarre1min.kr<br />운영시간: 평일 10–18시
              </p>
            </div>
            <div>
              <p style={{ ...T.lbl, fontSize: 11, color: "#555", marginBottom: 14, display: "block" }}>사업자 정보</p>
              <p style={{ ...T.b, fontSize: 11, color: "#242424", lineHeight: 2.2 }}>
                상호: 채플린 공작소<br />사업자등록번호: 000-00-00000<br />
                대표자: 채플린<br />통신판매업신고: 제0000-서울-0000호
              </p>
            </div>
          </div>
          <div style={{ borderTop: "1px solid #0c0c0c", paddingTop: 26, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <p style={{ ...T.b, fontSize: 12, color: "#1e1e1e" }}>© 2025 채플린 공작소. All rights reserved.</p>
            <p style={{ ...T.b, fontSize: 12, color: "#2a2a2a", fontStyle: "italic" }}>
              "진정성 있는 콘텐츠의 힘은 돈이다 — 채플린 공작소"
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ROOT APP  (view router + global state)
══════════════════════════════════════════════ */
export default function App() {
  // view: "main" | "checkout" | "mypage" | "admin"
  const [view,             setView]             = useState("main");
  const [cart,             setCart]             = useState([]);
  const [cartOpen,         setCartOpen]         = useState(false);
  const [modalProduct,     setModalProduct]     = useState(null);
  const [checkoutProduct,  setCheckoutProduct]  = useState(null);
  const [toast,            setToast]            = useState(null);
  const [orders,           setOrders]           = useState(INIT_ORDERS);
  const toastTimer = useRef(null);

  // Inject global CSS once
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  /* ── Helpers ── */
  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, { ...product, cartId: Date.now() + Math.random() }]);
    showToast("🛒 장바구니에 담겼습니다!");
    setCartOpen(true);
  };

  const removeFromCart = (cartId) =>
    setCart((prev) => prev.filter((i) => i.cartId !== cartId));

  const handleCheckout = (product) => {
    setCheckoutProduct(product);
    setCartOpen(false);
    setView("checkout");
  };

  const handleOrderComplete = () => {
    if (!checkoutProduct) return;
    const newOrder = {
      id:      `BZ-00${orders.length + 1}`,
      product: checkoutProduct.name,
      price:   checkoutProduct.price,
      date:    new Date().toISOString().slice(0, 10),
      status:  "pending",
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart((prev) => prev.filter((i) => i.id !== checkoutProduct.id));
    setCheckoutProduct(null);
    setView("mypage");
    setTimeout(() => showToast("✅ 결제 완료! 마이페이지에서 확인하세요."), 100);
  };

  /* ── View routing ── */
  if (view === "checkout")
    return (
      <CheckoutForm
        product={checkoutProduct}
        onBack={() => setView("main")}
        onComplete={handleOrderComplete}
        showToast={showToast}
      />
    );

  if (view === "mypage")
    return <MyPage orders={orders} onBack={() => setView("main")} />;

  if (view === "admin")
    return (
      <AdminDashboard
        orders={orders}
        setOrders={setOrders}
        onBack={() => setView("main")}
      />
    );

  /* ── Main view ── */
  return (
    <div style={{ background: "#000", color: "#fff", fontFamily: "'Noto Sans KR', sans-serif" }}>
      {/* Toast */}
      {toast && (
        <div
          className="toast-anim"
          style={{
            position: "fixed", bottom: 26, right: 26, zIndex: 9999,
            background: NEON, color: "#000", padding: "12px 22px",
            fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 700,
            fontSize: 13, borderRadius: 6, letterSpacing: "0.04em",
            boxShadow: `0 0 22px rgba(57,255,20,0.35)`, pointerEvents: "none",
          }}
        >
          {toast}
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        removeFromCart={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* Product Detail Modal */}
      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onAdd={addToCart}
        />
      )}

      {/* Landing Page */}
      <LandingPage
        onAddToCart={addToCart}
        onViewDetail={setModalProduct}
        cartCount={cart.length}
        onOpenCart={() => setCartOpen(true)}
        onViewMyPage={() => setView("mypage")}
        onViewAdmin={() => setView("admin")}
      />
    </div>
  );
}