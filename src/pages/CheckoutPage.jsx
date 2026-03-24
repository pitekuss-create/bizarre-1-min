import { useState } from "react";
import NavBar from "../components/layout/NavBar";
import BankTransferModal from "../components/ui/BankTransferModal";
import { T, NEON } from "../theme/tokens";
import { fmt } from "../utils/format";

const CATEGORY_OPTIONS = ["F&B", "패션/뷰티", "로컬 매장", "앱/서비스", "기타"];

export default function CheckoutPage({ cart = [], onBack, onComplete, showToast }) {
  const [form, setForm] = useState({
    brand: "",
    category: "",
    contact: "",
    address: "",
    memo: "",
  });
  const [modalOpen, setModalOpen] = useState(false);

  const totalAmount = cart?.reduce((s, i) => s + i.price, 0) ?? 0;

  const inputStyle = {
    width: "100%",
    background: "#111",
    border: "1px solid #242424",
    color: "#fff",
    padding: "13px 16px",
    borderRadius: 6,
    ...T.b,
    fontSize: 14,
    lineHeight: 1.6,
    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
  };

  const handleSubmit = () => {
    const required = ["brand", "category", "contact", "memo"];
    const missing = required.filter((k) => !form[k]?.trim());
    if (missing.length > 0) {
      showToast("⚠️ 브랜드명, 업종, 연락처, 추가 요청사항은 필수입니다.");
      return;
    }
    setModalOpen(true);
  };

  const handleConfirm = () => {
    setModalOpen(false);
    onComplete(form, cart);
  };

  const FIELDS = [
    { key: "brand", label: "브랜드명 / 상호 *", ph: "예: 홍길동 치킨", type: "text" },
    {
      key: "contact",
      label: "연락처 (카카오 ID 또는 전화번호) *",
      ph: "예: @kakao_id 또는 010-1234-5678",
      type: "text",
    },
    { key: "address", label: "제품 수령/방문 주소 (선택)", ph: "예: 서울시 강남구 테헤란로 00길 00", type: "text", optional: true },
  ];

  return (
    <div className="bg-black min-h-screen font-sans">
      <NavBar label="결제 및 의뢰서 작성" onBack={onBack} />

      <div className="max-w-[640px] mx-auto px-9 pt-[52px] pb-9">
        <h1 style={{ ...T.h, fontSize: 30, color: "#fff", marginBottom: 10 }} className="font-sans">
          결제 및 의뢰서 작성
        </h1>
        <p style={{ ...T.b, fontSize: 14, color: "#ccc", marginBottom: 44 }} className="font-sans">
          정확한 정보를 입력해주시면 기획안 수립에 바로 활용됩니다.
        </p>

        <div
          className="rounded-lg p-5 mb-10 border border-[#1e1e1e] font-sans"
          style={{ background: "#0d0d0d" }}
        >
          <p style={{ ...T.lbl, fontSize: 11, color: "#ccc", marginBottom: 12 }}>선택하신 상품</p>
          {cart?.map((item) => (
            <div
              key={item.cartId}
              className="flex justify-between items-center py-3 border-b border-[#1a1a1a] last:border-0"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.emoji}</span>
                <p style={{ ...T.b, fontSize: 13, color: "#ddd", lineHeight: 1.5 }}>{item.name}</p>
              </div>
              <span style={{ ...T.lbl, fontSize: 14, color: NEON, letterSpacing: "0.03em" }}>
                {fmt(item.price)}
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-4 mt-2 border-t border-[#1a1a1a]">
            <span style={{ ...T.lbl, fontSize: 13, color: "#ccc" }}>총 금액</span>
            <span style={{ ...T.h, fontSize: 20, color: NEON, letterSpacing: "0.03em" }}>
              {fmt(totalAmount)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <label className="font-sans block mb-2" style={{ ...T.lbl, fontSize: 12, color: "#ccc" }}>업종 *</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              style={inputStyle}
              className="font-sans focus:border-neon focus:outline-none"
            >
              <option value="">선택하세요</option>
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label
                className="font-sans"
                style={{
                  ...T.lbl,
                  fontSize: 12,
                  color: "#ccc",
                  display: "block",
                  marginBottom: 10,
                }}
              >
                {f.label}
              </label>
              <input
                type={f.type || "text"}
                placeholder={f.ph}
                value={form[f.key]}
                onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                style={inputStyle}
                className="font-sans focus:border-neon focus:outline-none"
              />
            </div>
          ))}
          <div>
            <label
              className="font-sans"
              style={{
                ...T.lbl,
                fontSize: 12,
                color: "#ccc",
                display: "block",
                marginBottom: 10,
              }}
            >
              추가 요청사항 / 금기사항 *
            </label>
            <textarea
              placeholder="예: 경쟁사 언급 금지, 반드시 포함할 키워드 등"
              value={form.memo}
              onChange={(e) => setForm((p) => ({ ...p, memo: e.target.value }))}
              style={{ ...inputStyle, height: 100, resize: "vertical" }}
              className="font-sans focus:border-neon focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-10 w-full py-4 rounded-lg font-sans font-bold text-base transition-all border-none cursor-pointer"
          style={{
            background: NEON,
            color: "#000",
            letterSpacing: "0.06em",
          }}
        >
          의뢰서 제출하기
        </button>
      </div>

      {modalOpen && (
        <BankTransferModal totalAmount={totalAmount} onConfirm={handleConfirm} />
      )}
    </div>
  );
}
