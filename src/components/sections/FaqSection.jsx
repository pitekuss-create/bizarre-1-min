import { T, NEON } from "../../theme/tokens";
import { FAQS } from "../../constants/faqs";

export default function FaqSection({ openFaq, setOpenFaq }) {
  return (
    <section className="bg-black py-24 px-9">
      <div className="max-w-[740px] mx-auto">
        <p style={{ ...T.lbl, fontSize: 11, color: NEON, marginBottom: 20 }}>FAQ</p>
        <h2 style={{ ...T.h, fontSize: "clamp(24px, 4.8vw, 52px)", marginBottom: 56 }}>
          그래도 <span style={{ color: NEON }}>궁금하죠?</span>
        </h2>
        <div>
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-[#181818]">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full bg-transparent border-none text-white cursor-pointer flex justify-between items-center py-5 gap-4 text-left font-sans font-bold text-[15px] leading-relaxed"
                style={{ letterSpacing: "0.05em" }}
              >
                <span>{faq.q}</span>
                <span style={{ color: NEON, flexShrink: 0, fontSize: 22, lineHeight: 1 }}>
                  {openFaq === i ? "−" : "+"}
                </span>
              </button>
              {openFaq === i && (
                <p style={{ ...T.b, fontSize: 14, color: "#b0b0b0", paddingBottom: 22 }}>{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
