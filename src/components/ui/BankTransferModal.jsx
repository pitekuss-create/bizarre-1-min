import { T, NEON } from "../../theme/tokens";
import { fmt } from "../../utils/format";

export default function BankTransferModal({ totalAmount, onConfirm }) {
  return (
    <div
      className="fixed inset-0 z-[950] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm font-sans"
      onClick={(e) => e.target === e.currentTarget && onConfirm()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#111] border border-[#2a2a2a] rounded-xl w-full max-w-[480px] p-8"
      >
        <h3 style={{ ...T.h, fontSize: 20, color: "#fff", marginBottom: 20, textAlign: "center" }}>
          접수 완료!
        </h3>
        <p
          style={{
            ...T.b,
            fontSize: 15,
            color: "#ccc",
            lineHeight: 1.9,
            marginBottom: 16,
          }}
        >
          작업 시작을 위해 아래 계좌로{" "}
          <span style={{ color: NEON, fontWeight: 700 }}>{fmt(totalAmount)}</span>을 입금해 주세요.
        </p>
        <div
          className="rounded-lg p-4 mb-6"
          style={{
            background: "#0d0d0d",
            border: "1px solid #1a1a1a",
            ...T.b,
            fontSize: 14,
            color: "#ddd",
            lineHeight: 1.8,
          }}
        >
          🏦 카카오뱅크 3333-00-0000000
          <br />
          (예금주: 채플린공작소)
        </div>
        <p style={{ ...T.b, fontSize: 13, color: "#888", marginBottom: 24 }}>
          입금 확인 즉시 등록하신 연락처로 맞춤 기획이 시작됩니다.
        </p>
        <button
          onClick={onConfirm}
          className="w-full py-4 rounded-lg font-sans font-bold text-base cursor-pointer transition-all border-none"
          style={{
            background: NEON,
            color: "#000",
            letterSpacing: "0.06em",
          }}
        >
          확인 및 마이페이지로 이동
        </button>
      </div>
    </div>
  );
}
