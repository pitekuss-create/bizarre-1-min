import { useState, useRef } from "react";
import TopNav from "../components/layout/TopNav";
import Ticker from "../components/layout/Ticker";
import HeroSection from "../components/sections/HeroSection";
import ProblemSolutionSection from "../components/sections/ProblemSolutionSection";
import MenuBoardSection from "../components/sections/MenuBoardSection";
import HowItWorksSection from "../components/sections/HowItWorksSection";
import FaqSection from "../components/sections/FaqSection";
import CtaBanner from "../components/sections/CtaBanner";
import Footer from "../components/sections/Footer";

export default function LandingPage({
  products = [],
  onAddToCart,
  onViewDetail,
  cartCount,
  onOpenCart,
  onViewMyPage,
  onViewAdmin,
  onViewLogin,
  onLogout,
}) {
  const [activeCat, setActiveCat] = useState("전체");
  const [openFaq, setOpenFaq] = useState(null);
  const section2Ref = useRef(null);

  const filteredProducts =
    activeCat === "전체" ? products : products.filter((p) => p.cat === activeCat);

  return (
    <div>
      <TopNav
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        onViewMyPage={onViewMyPage}
        onViewAdmin={onViewAdmin}
        onViewLogin={onViewLogin}
        onLogout={onLogout}
      />
      <Ticker />

      <HeroSection section2Ref={section2Ref} />
      <div ref={section2Ref}>
        <ProblemSolutionSection />
      </div>
      <MenuBoardSection
        activeCat={activeCat}
        setActiveCat={setActiveCat}
        filteredProducts={filteredProducts}
        onViewDetail={onViewDetail}
        onAddToCart={onAddToCart}
        cartCount={cartCount}
      />
      <HowItWorksSection />
      <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <CtaBanner />
      <Footer />
    </div>
  );
}
