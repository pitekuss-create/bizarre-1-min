import { T, NEON } from "../../theme/tokens";
import { CATEGORIES } from "../../constants/products";
import ProductCard from "../product/ProductCard";

export default function MenuBoardSection({
  activeCat,
  setActiveCat,
  filteredProducts,
  onViewDetail,
  onAddToCart,
  cartCount,
}) {
  return (
    <section className="bg-black py-24 px-9">
      <div className="max-w-[1080px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-5 mb-8">
          <div>
            <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 14 }}>MENU BOARD</p>
            <h2 style={{ ...T.h, fontSize: "clamp(24px, 4.8vw, 52px)" }}>
              기상천외 <span style={{ color: NEON }}>콘텐츠 메뉴판</span>
            </h2>
          </div>
          <p style={{ ...T.b, fontSize: 13, color: "#aaa" }}>장바구니 {cartCount}개</p>
        </div>

        <div className="flex gap-2 flex-wrap mb-9">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className="py-2 px-4 rounded border cursor-pointer transition-all"
              style={{
                background: "transparent",
                borderColor: activeCat === cat ? NEON : "#242424",
                color: activeCat === cat ? NEON : "#aaa",
                fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.06em",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(290px,1fr))]">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetail={onViewDetail}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
