import { useState } from "react";
import { X, Play, Check } from "lucide-react";
import { T, NEON } from "../../theme/tokens";
import { fmt } from "../../utils/format";

const INCLUDES = [
  "기획 및 시나리오 작성",
  "촬영 스태프 및 장비 일체",
  "편집 및 후반 작업",
  "mp4 최종 파일 납품",
];

export default function ProductModal({ product, onClose, onAdd, onSave, isAdmin }) {
  const [editName, setEditName] = useState(product.name);
  const [editDesc, setEditDesc] = useState(product.desc);
  const [editDetail, setEditDetail] = useState(product.detail);

  const handleSave = () => {
    onSave?.({
      ...product,
      name: editName,
      desc: editDesc,
      detail: editDetail,
    });
    onClose();
  };

  const inputStyle = {
    width: "100%",
    background: "#0d0d0d",
    border: "1px solid #2a2a2a",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 6,
    ...T.b,
    fontSize: 14,
    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[800] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#111] border border-[#2a2a2a] rounded-xl w-full max-w-[520px] max-h-[90vh] overflow-y-auto"
      >
        <div className="bg-[#090909] h-60 flex flex-col items-center justify-center gap-3.5 rounded-t-xl border-b border-[#1a1a1a] relative">
          <span className="absolute top-3.5 left-4 text-4xl">{product.emoji}</span>
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 border border-[#333] text-[#aaa] cursor-pointer"
          >
            <X size={14} />
          </button>
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(57,255,20,0.08)",
              border: `2px solid ${NEON}`,
            }}
          >
            <Play size={24} color={NEON} fill={NEON} />
          </div>
          <span style={{ ...T.lbl, fontSize: 11, color: "#ccc" }}>미리보기 영상</span>
        </div>

        <div className="p-[26px_30px]">
          <div className="flex gap-2 mb-3.5 flex-wrap">
            {product.badge && (
              <span
                style={{
                  background: NEON,
                  color: "#000",
                  fontSize: 10,
                  fontWeight: 900,
                  padding: "2px 9px",
                  borderRadius: 2,
                  letterSpacing: "0.08em",
                }}
              >
                {product.badge}
              </span>
            )}
            <span
              style={{
                border: `1px solid ${NEON}`,
                color: NEON,
                fontSize: 10,
                fontWeight: 700,
                padding: "2px 9px",
                borderRadius: 2,
                letterSpacing: "0.08em",
              }}
            >
              {product.cat}
            </span>
          </div>

          {isAdmin ? (
            <>
              <label className="block text-xs font-bold text-[#aaa] mb-1">상품명</label>
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                style={inputStyle}
                className="mb-4 focus:border-neon focus:outline-none"
              />
              <label className="block text-xs font-bold text-[#aaa] mb-1">짧은 설명</label>
              <input
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                style={inputStyle}
                className="mb-4 focus:border-neon focus:outline-none"
              />
              <label className="block text-xs font-bold text-[#aaa] mb-1">상세 설명</label>
              <textarea
                value={editDetail}
                onChange={(e) => setEditDetail(e.target.value)}
                style={{ ...inputStyle, height: 80, resize: "vertical" }}
                className="mb-4 focus:border-neon focus:outline-none"
              />
            </>
          ) : (
            <>
              <h2 style={{ ...T.h, fontSize: 18, color: "#fff", marginBottom: 12 }}>{product.name}</h2>
              <p style={{ ...T.b, fontSize: 14, color: "#ccc", marginBottom: 24 }}>{product.detail}</p>
            </>
          )}

          <div
            className="rounded-lg p-4 mb-6 border border-[#1a1a1a]"
            style={{ background: "#0d0d0d" }}
          >
            <p style={{ ...T.lbl, fontSize: 11, color: "#aaa", marginBottom: 12 }}>포함 사항</p>
            {INCLUDES.map((item) => (
              <div key={item} className="flex items-center gap-2.5 mt-2">
                <Check size={13} color={NEON} />
                <span style={{ ...T.b, fontSize: 13, color: "#ccc" }}>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center gap-4 flex-wrap">
            <span style={{ ...T.h, fontSize: 26, color: NEON, letterSpacing: "0.03em" }}>
              {fmt(product.price)}
            </span>
            <div className="flex gap-2">
              {isAdmin && (
                <button
                  onClick={handleSave}
                  className="py-2 px-5 rounded-lg font-sans font-bold text-sm cursor-pointer border transition-all"
                  style={{
                    background: "transparent",
                    borderColor: NEON,
                    color: NEON,
                  }}
                >
                  저장
                </button>
              )}
              {!isAdmin && (
                <button
                  onClick={() => {
                    onAdd(product);
                    onClose();
                  }}
                  style={{
                    background: NEON,
                    color: "#000",
                    border: "none",
                    padding: "12px 26px",
                    ...T.lbl,
                    fontSize: 14,
                    cursor: "pointer",
                    borderRadius: 8,
                    letterSpacing: "0.05em",
                  }}
                >
                  🛒 장바구니 담기
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
