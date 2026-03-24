import { useState, useRef } from "react";
import CartDrawer from "./components/cart/CartDrawer";
import ProductModal from "./components/product/ProductModal";
import LandingPage from "./pages/LandingPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import MyPage from "./pages/MyPage";
import AdminPage from "./pages/AdminPage";
import { NEON } from "./theme/tokens";
import { PRODUCTS as INIT_PRODUCTS } from "./constants/products";
import { useApp } from "./context/AppContext";

export default function App() {
  const { currentUser, logout, addOrder } = useApp();
  const [view, setView] = useState("main");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const [products, setProducts] = useState([...INIT_PRODUCTS]);
  const toastTimer = useRef(null);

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

  const handleViewDetail = (product) => {
    if (!currentUser) {
      alert("로그인 후 이용 가능합니다");
      setView("login");
      return;
    }
    setModalProduct(product);
  };

  const handleCheckout = (cartItems) => {
    if (!currentUser) {
      alert("로그인 후 이용 가능합니다");
      setView("login");
      return;
    }
    setCheckoutProduct(cartItems);
    setCartOpen(false);
    setView("checkout");
  };

  const handleOrderComplete = (form, cartItems) => {
    if (!cartItems?.length || !currentUser) return;
    const items = cartItems.map(({ name, price, emoji }) => ({ name, price, emoji }));
    const totalPrice = cartItems.reduce((s, i) => s + i.price, 0);
    addOrder({
      userId: currentUser.id,
      items,
      totalPrice,
      brand: form.brand,
      category: form.category,
      contact: form.contact,
      address: form.address || "",
      memo: form.memo,
    });
    setCart([]);
    setCheckoutProduct(null);
    setView("mypage");
    setTimeout(() => showToast("✅ 접수 완료! 마이페이지에서 확인하세요."), 100);
  };

  const handleProductSave = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? { ...p, ...updatedProduct } : p))
    );
    setModalProduct((p) => (p?.id === updatedProduct.id ? { ...p, ...updatedProduct } : p));
  };

  const handleLogout = () => {
    logout();
    setView("main");
  };

  if (view === "login")
    return (
      <LoginPage
        onSuccess={() => setView("main")}
        onNavigateToSignUp={() => setView("signup")}
        onBack={() => setView("main")}
      />
    );

  if (view === "signup")
    return (
      <SignUpPage
        onNavigateToLogin={() => setView("login")}
        onBack={() => setView("main")}
      />
    );

  if (view === "checkout")
    return (
      <CheckoutPage
        cart={checkoutProduct}
        onBack={() => {
          setCheckoutProduct(null);
          setView("main");
        }}
        onComplete={handleOrderComplete}
        showToast={showToast}
      />
    );

  if (view === "mypage")
    return (
      <MyPage
        onBack={() => setView("main")}
        onLogout={currentUser ? handleLogout : undefined}
      />
    );

  if (view === "admin") {
    if (currentUser?.role !== "admin") {
      return (
        <div className="bg-black min-h-screen flex items-center justify-center font-sans">
          <div className="text-center">
            <p className="text-xl text-[#ccc] mb-4">권한이 없습니다.</p>
            <button
              onClick={() => setView("main")}
              className="py-2 px-6 rounded border border-neon text-neon hover:bg-neon/10 transition-colors"
            >
              메인으로 돌아가기
            </button>
          </div>
        </div>
      );
    }
    return (
      <AdminPage
        products={products}
        setProducts={setProducts}
        onBack={() => setView("main")}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="bg-black text-white font-sans">
      {toast && (
        <div
          className="animate-toastIn fixed bottom-6 right-6 z-[9999] py-3 px-5 rounded-md font-sans font-bold text-sm pointer-events-none"
          style={{
            background: NEON,
            color: "#000",
            letterSpacing: "0.04em",
            boxShadow: `0 0 22px rgba(57,255,20,0.35)`,
          }}
        >
          {toast}
        </div>
      )}

      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        removeFromCart={removeFromCart}
        onCheckout={handleCheckout}
      />

      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onAdd={addToCart}
          onSave={handleProductSave}
          isAdmin={currentUser?.role === "admin"}
        />
      )}

      <LandingPage
        products={products}
        onAddToCart={addToCart}
        onViewDetail={handleViewDetail}
        cartCount={cart.length}
        onOpenCart={() => setCartOpen(true)}
        onViewMyPage={() => setView("mypage")}
        onViewAdmin={() => setView("admin")}
        onViewLogin={() => setView("login")}
        onLogout={handleLogout}
      />
    </div>
  );
}
