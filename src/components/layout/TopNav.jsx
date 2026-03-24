import { ShoppingCart } from "lucide-react";
import { T, NEON } from "../../theme/tokens";
import { useApp } from "../../context/AppContext";

export default function TopNav({
  cartCount,
  onOpenCart,
  onViewMyPage,
  onViewAdmin,
  onViewLogin,
  onLogout,
}) {
  const { currentUser, loginUser } = useApp();
  const userRole = currentUser?.role ?? "guest";

  const navButtons = () => {
    if (userRole === "guest") {
      return [
        { label: "메뉴판", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
        { label: "로그인", action: onViewLogin },
      ];
    }
    if (userRole === "admin") {
      return [
        { label: "메뉴판", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
        { label: "관리자페이지", action: onViewAdmin },
        { label: "마이페이지", action: onViewMyPage },
        { label: "로그아웃", action: onLogout ?? (() => {}) },
      ];
    }
    return [
      { label: "메뉴판", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
      { label: "마이페이지", action: onViewMyPage },
      { label: "로그아웃", action: onLogout ?? (() => {}) },
    ];
  };

  return (
    <nav
      className="sticky top-0 z-[200] border-b border-[#1a1a1a] backdrop-blur-md px-9 flex items-center justify-between h-[58px] font-sans"
      style={{ background: "rgba(0,0,0,0.96)" }}
    >
      <span style={{ ...T.lbl, fontSize: 16, color: NEON, letterSpacing: "0.12em" }}>
        [ZzalZzal]
      </span>

      <div className="flex items-center gap-2">
        {navButtons().map((item) => (
          <button
            key={item.label}
            onClick={item.action}
            className="py-2 px-4 rounded border border-[#222] text-[#ccc] hover:text-neon hover:border-neon/50 cursor-pointer transition-all font-sans font-bold text-xs"
            style={{ letterSpacing: "0.06em" }}
          >
            {item.label}
          </button>
        ))}

        {userRole === "guest" && (
          <span className="flex items-center gap-1 ml-2 text-[10px] text-[#ccc]">
            <button
              onClick={() => loginUser("admin@test.com", "admin123")}
              className="px-2 py-1 rounded border border-[#333] hover:text-neon hover:border-neon/30 cursor-pointer"
            >
              관리자 테스트
            </button>
          </span>
        )}

        <button
          onClick={onOpenCart}
          className="flex items-center gap-2 py-2 px-4 rounded-md cursor-pointer font-sans font-bold text-xs border-none"
          style={{
            background: NEON,
            color: "#000",
            letterSpacing: "0.06em",
          }}
        >
          <ShoppingCart size={14} />
          장바구니 {cartCount > 0 ? `(${cartCount})` : ""}
        </button>
      </div>
    </nav>
  );
}
