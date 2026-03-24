import { ShoppingCart, Eye } from "lucide-react";
import { T, NEON } from "../../theme/tokens";
import { fmt } from "../../utils/format";

export default function ProductCard({ product, onViewDetail, onAddToCart }) {
  return (
    <div
      className="bg-[#0d0d0d] border border-[#1c1c1c] rounded-lg overflow-hidden transition-all duration-250 hover:border-neon hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(57,255,20,0.12)]"
    >
      <div className="h-[158px] bg-[#111] flex items-center justify-center text-5xl relative">
        {product.emoji}
        {product.badge && (
          <span
            className="absolute top-3 right-3 text-xs font-black px-2 py-0.5 rounded-sm"
            style={{
              background: NEON,
              color: "#000",
              fontSize: 9,
              letterSpacing: "0.08em",
            }}
          >
            {product.badge}
          </span>
        )}
        <span
          className="absolute bottom-2.5 left-3 text-xs font-bold px-2 py-0.5 rounded-sm"
          style={{
            border: `1px solid ${NEON}`,
            color: NEON,
            fontSize: 9,
            letterSpacing: "0.08em",
          }}
        >
          {product.cat}
        </span>
      </div>

      <div className="px-5 pt-5 pb-4">
        <h3 style={{ ...T.h, fontSize: 14, color: "#fff", lineHeight: 1.6, marginBottom: 8 }}>
          {product.name}
        </h3>
        <p style={{ ...T.b, fontSize: 12, color: "#b0b0b0", marginBottom: 16 }}>{product.desc}</p>
        <div className="flex justify-between items-center pt-3.5 border-t border-[#181818]">
          <span style={{ ...T.h, fontSize: 22, color: NEON, letterSpacing: "0.03em" }}>
            {fmt(product.price)}
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={() => onViewDetail(product)}
              className="flex items-center gap-1 py-2 px-3 rounded border bg-transparent cursor-pointer"
              style={{
                borderColor: NEON,
                color: NEON,
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.05em",
              }}
            >
              <Eye size={12} /> 상세
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="flex items-center gap-1 py-2 px-3 rounded border-none cursor-pointer"
              style={{
                background: NEON,
                color: "#000",
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                fontWeight: 900,
                fontSize: 11,
                letterSpacing: "0.05em",
              }}
            >
              <ShoppingCart size={12} /> 담기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
