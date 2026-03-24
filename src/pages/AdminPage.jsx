import { useState } from "react";
import { Upload, ChevronUp, ChevronDown } from "lucide-react";
import NavBar from "../components/layout/NavBar";
import { STATUS_OPTIONS } from "../constants/orderStatus";
import { T, NEON } from "../theme/tokens";
import { fmt } from "../utils/format";
import { useApp } from "../context/AppContext";

export default function AdminPage({ products, setProducts, onBack, onLogout }) {
  const { orders, updateOrderStatus } = useApp();
  const [uploadTarget, setUploadTarget] = useState(null);

  const changeStatus = (id, status) => updateOrderStatus(id, status);

  const summary = [
    { label: "전체 주문", val: orders.length },
    {
      label: "입금 대기",
      val: orders.filter((o) => o.status === "deposit_pending" || o.status === "pending").length,
    },
    {
      label: "결제 완료",
      val: orders.filter((o) => o.status === "payment_complete").length,
    },
    {
      label: "촬영/편집 중",
      val: orders.filter((o) =>
        ["filming", "editing", "in_progress"].includes(o.status)
      ).length,
    },
    {
      label: "완료/다운로드",
      val: orders.filter((o) => o.status === "completed").length,
    },
  ];

  const moveProduct = (index, direction) => {
    const newProducts = [...products];
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= products.length) return;
    [newProducts[index], newProducts[target]] = [newProducts[target], newProducts[index]];
    setProducts(newProducts);
  };

  const getOrderLabel = (o) => (o.items?.length ? o.items.map((i) => i.name).join(", ") : o.product);
  const getOrderPrice = (o) => o.totalPrice ?? o.price ?? 0;

  return (
    <div className="bg-black min-h-screen font-sans">
      <NavBar
        label="관리자 대시보드"
        onBack={onBack}
        right={
          <div className="flex items-center gap-3">
            <span
              className="rounded-sm px-3.5 py-1 text-[11px] font-bold"
              style={{
                background: "rgba(57,255,20,0.1)",
                border: `1px solid ${NEON}`,
                color: NEON,
                letterSpacing: "0.14em",
              }}
            >
              ADMIN
            </span>
            {onLogout && (
              <button
                onClick={onLogout}
                className="text-xs font-bold text-[#ccc] hover:text-neon transition-colors"
              >
                로그아웃
              </button>
            )}
          </div>
        }
      />

      <div className="max-w-[1100px] mx-auto px-9 pt-[52px] pb-9">
        <h1 style={{ ...T.h, fontSize: 30, color: "#fff", marginBottom: 10 }}>관리자 대시보드</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#ccc", marginBottom: 44 }}>
          주문 상태를 관리하고 상품 순서를 변경할 수 있습니다.
        </p>

        <h2 style={{ ...T.h, fontSize: 19, color: "#fff", marginBottom: 22 }}>상품 순서</h2>
        <div className="rounded-lg border border-[#1a1a1a] overflow-hidden mb-12" style={{ background: "#0d0d0d" }}>
          {products.map((p, idx) => (
            <div
              key={p.id}
              className="flex items-center gap-4 px-5 py-4 border-b border-[#1a1a1a] last:border-0"
            >
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => moveProduct(idx, "up")}
                  disabled={idx === 0}
                  className="p-1 rounded text-[#ccc] hover:text-neon disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={() => moveProduct(idx, "down")}
                  disabled={idx === products.length - 1}
                  className="p-1 rounded text-[#ccc] hover:text-neon disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronDown size={18} />
                </button>
              </div>
              <span className="text-2xl w-10 text-center">{p.emoji}</span>
              <div className="flex-1 min-w-0">
                <p style={{ ...T.b, fontSize: 14, color: "#ddd" }}>{p.name}</p>
                <p style={{ ...T.b, fontSize: 12, color: "#ccc" }}>{p.cat}</p>
              </div>
              <span style={{ ...T.lbl, fontSize: 14, color: NEON }}>{fmt(p.price)}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-3.5 mb-12 grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
          {summary.map((s) => (
            <div
              key={s.label}
              className="rounded-lg p-5 border border-[#1a1a1a]"
              style={{ background: "#0d0d0d" }}
            >
              <p style={{ ...T.lbl, fontSize: 11, color: "#ccc", marginBottom: 10 }}>{s.label}</p>
              <p style={{ ...T.h, fontSize: 30, color: "#fff", letterSpacing: "0.02em" }}>{s.val}</p>
            </div>
          ))}
        </div>

        <h2 style={{ ...T.h, fontSize: 19, color: "#fff", marginBottom: 22 }}>주문 목록</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[740px] font-sans">
            <thead>
              <tr className="border-b border-[#1e1e1e]">
                {["주문 번호", "상품명", "금액", "주문일", "상태 관리", "파일 업로드"].map((h) => (
                  <th
                    key={h}
                    style={{
                      ...T.lbl,
                      fontSize: 11,
                      color: "#ccc",
                      padding: "12px 18px",
                      textAlign: "left",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-[#111]">
                  <td
                    style={{
                      padding: "18px 18px",
                      ...T.b,
                      fontSize: 13,
                      color: "#ccc",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {order.id}
                  </td>
                  <td
                    style={{
                      padding: "18px 18px",
                      ...T.b,
                      fontSize: 13,
                      color: "#ddd",
                      lineHeight: 1.55,
                      maxWidth: 240,
                    }}
                  >
                    {getOrderLabel(order)}
                  </td>
                  <td
                    style={{
                      padding: "18px 18px",
                      ...T.lbl,
                      fontSize: 14,
                      color: NEON,
                      whiteSpace: "nowrap",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {fmt(getOrderPrice(order))}
                  </td>
                  <td
                    style={{
                      padding: "18px 18px",
                      ...T.b,
                      fontSize: 13,
                      color: "#ccc",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {order.date}
                  </td>
                  <td style={{ padding: "18px 18px", whiteSpace: "nowrap" }}>
                    <select
                      value={order.status}
                      onChange={(e) => changeStatus(order.id, e.target.value)}
                      className="font-sans text-xs cursor-pointer rounded px-3 py-2 transition-colors"
                      style={{
                        background: "#1a1a1a",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <option key={o.v} value={o.v}>
                          {o.l}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: "18px 18px" }}>
                    <button
                      onClick={() => setUploadTarget((t) => (t === order.id ? null : order.id))}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded cursor-pointer transition-all font-sans font-bold text-xs"
                      style={{
                        background: "transparent",
                        border: "1px solid #2a2a2a",
                        color: "#ccc",
                        letterSpacing: "0.05em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <Upload size={13} /> 파일 업로드
                    </button>
                    {uploadTarget === order.id && (
                      <div
                        className="mt-2 rounded p-4 text-center font-sans"
                        style={{
                          background: "#0d0d0d",
                          border: "1px dashed #2e2e2e",
                          ...T.b,
                          fontSize: 12,
                          color: "#ccc",
                          lineHeight: 1.8,
                        }}
                      >
                        mp4 파일을 드래그하거나
                        <br />
                        클릭하여 업로드
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
