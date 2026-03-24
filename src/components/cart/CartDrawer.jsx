import { X, Trash2 } from "lucide-react";
import { T, NEON } from "../../theme/tokens";
import { fmt } from "../../utils/format";

export default function CartDrawer({ cart, open, onClose, removeFromCart, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[900] bg-black/75 backdrop-blur-sm"
        />
      )}

      <div
        className="fixed top-0 right-0 bottom-0 z-[1000] flex flex-col bg-[#0e0e0e] border-l border-[#1e1e1e] font-sans w-[420px]"
        style={{
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.34s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        <div className="flex justify-between items-center flex-shrink-0 px-7 py-5 border-b border-[#1a1a1a]">
          <span style={{ ...T.lbl, fontSize: 16, color: "#fff", letterSpacing: "0.08em" }}>
            장바구니 ({cart.length})
          </span>
          <button
            onClick={onClose}
            className="bg-transparent border-none text-[#aaa] cursor-pointer p-1"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-3">
          {cart.length === 0 ? (
            <p
              style={{
                ...T.b,
                fontSize: 14,
                color: "#aaa",
                textAlign: "center",
                padding: "64px 0",
              }}
            >
              장바구니가 비어있습니다.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartId}
                className="flex gap-3.5 py-4 border-b border-[#161616] items-start"
              >
                <span className="text-[28px] shrink-0 leading-tight">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p style={{ ...T.b, fontSize: 13, color: "#ccc", lineHeight: 1.6, marginBottom: 8 }}>
                    {item.name}
                  </p>
                  <p style={{ ...T.lbl, fontSize: 16, color: NEON, letterSpacing: "0.03em" }}>
                    {fmt(item.price)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.cartId)}
                  className="bg-transparent border-none text-[#3a3a3a] cursor-pointer p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-7 py-5 border-t border-[#1a1a1a] bg-[#090909] flex-shrink-0">
            <div className="flex justify-between items-center mb-4">
              <span style={{ ...T.lbl, fontSize: 13, color: "#aaa" }}>합계</span>
              <span style={{ ...T.h, fontSize: 24, color: NEON, letterSpacing: "0.03em" }}>
                {fmt(total)}
              </span>
            </div>
            <button
              onClick={() => onCheckout(cart)}
              style={{
                width: "100%",
                background: NEON,
                color: "#000",
                border: "none",
                padding: "15px 0",
                ...T.lbl,
                fontSize: 15,
                cursor: "pointer",
                borderRadius: 8,
                letterSpacing: "0.06em",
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
