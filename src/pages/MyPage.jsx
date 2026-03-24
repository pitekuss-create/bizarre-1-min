import { useState, useMemo, useEffect } from "react";
import { Download } from "lucide-react";
import NavBar from "../components/layout/NavBar";
import TimelineView from "../components/mypage/TimelineView";
import StatusBadge from "../components/ui/StatusBadge";
import NeonBtn from "../components/ui/NeonBtn";
import { T, NEON } from "../theme/tokens";
import { fmt } from "../utils/format";
import { useApp } from "../context/AppContext";
import { getStepFromStatus } from "../constants/statusToStep";

export default function MyPage({ onBack, onLogout }) {
  const { currentUser, orders } = useApp();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [viewingStep, setViewingStep] = useState(0);

  const myOrders = useMemo(
    () => (orders || []).filter((o) => o.userId === currentUser?.id),
    [orders, currentUser?.id]
  );

  const orderStep = selectedOrder ? getStepFromStatus(selectedOrder.status) : 0;
  const activeStep = viewingStep;

  useEffect(() => {
    if (selectedOrder) {
      setViewingStep(getStepFromStatus(selectedOrder.status));
    }
  }, [selectedOrder?.id, selectedOrder?.status]);

  useEffect(() => {
    if (myOrders.length === 0) {
      setSelectedOrder(null);
    } else if (!selectedOrder || !myOrders.find((o) => o.id === selectedOrder.id)) {
      setSelectedOrder(myOrders[0]);
    }
  }, [myOrders]);

  const stats = [
    { label: "전체", val: `${myOrders.length}건` },
    {
      label: "입금 대기",
      val: `${myOrders.filter((o) => o.status === "deposit_pending" || o.status === "pending").length}건`,
    },
    {
      label: "진행 중",
      val: `${myOrders.filter((o) => ["filming", "editing", "in_progress"].includes(o.status)).length}건`,
    },
    { label: "완료", val: `${myOrders.filter((o) => o.status === "completed").length}건` },
  ];

  const getOrderTotal = (order) => order.totalPrice ?? order.price ?? 0;
  const getOrderLabel = (order) => {
    if (order.items?.length) {
      return order.items.map((i) => i.name).join(", ");
    }
    return order.product ?? "";
  };

  return (
    <div className="bg-black min-h-screen font-sans">
      <NavBar
        label="광고주 마이페이지"
        onBack={onBack}
        right={
          onLogout ? (
            <button
              onClick={onLogout}
              className="text-xs font-bold text-[#ccc] hover:text-neon transition-colors"
            >
              로그아웃
            </button>
          ) : null
        }
      />

      <div className="max-w-[900px] mx-auto px-9 pt-[52px] pb-9">
        <h1 style={{ ...T.h, fontSize: 30, color: "#fff", marginBottom: 10 }}>마이페이지</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#ccc", marginBottom: 44 }}>
          주문 내역과 납품 현황을 확인하세요.
        </p>

        <div className="grid gap-3.5 mb-12 grid-cols-[repeat(auto-fit,minmax(160px,1fr))]">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg p-5 border border-[#1a1a1a]"
              style={{ background: "#0d0d0d" }}
            >
              <p style={{ ...T.lbl, fontSize: 11, color: "#ccc", marginBottom: 10 }}>{s.label}</p>
              <p style={{ ...T.h, fontSize: 22, color: "#fff", letterSpacing: "0.03em" }}>{s.val}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0">
            <h2 style={{ ...T.h, fontSize: 19, color: "#fff", marginBottom: 22 }}>내 주문 목록</h2>
            <div className="flex flex-col gap-3.5">
              {myOrders.length === 0 ? (
                <p style={{ ...T.b, fontSize: 14, color: "#ccc" }}>주문 내역이 없습니다.</p>
              ) : (
                myOrders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="rounded-lg p-6 border cursor-pointer transition-all"
                    style={{
                      background: selectedOrder?.id === order.id ? "#111" : "#0d0d0d",
                      borderColor: selectedOrder?.id === order.id ? NEON : "#1a1a1a",
                    }}
                  >
                    <div className="flex justify-between items-start flex-wrap gap-3.5">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2.5 mb-2.5 flex-wrap">
                          <span style={{ ...T.lbl, fontSize: 11, color: "#ccc" }}>{order.id}</span>
                          <StatusBadge status={order.status} />
                        </div>
                        <p
                          style={{
                            ...T.b,
                            fontSize: 14,
                            color: "#ddd",
                            lineHeight: 1.55,
                            marginBottom: 6,
                          }}
                        >
                          {getOrderLabel(order)}
                        </p>
                        <p style={{ ...T.b, fontSize: 12, color: "#ccc" }}>주문일: {order.date}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          style={{
                            ...T.h,
                            fontSize: 18,
                            color: NEON,
                            letterSpacing: "0.03em",
                            marginBottom: 12,
                          }}
                        >
                          {fmt(getOrderTotal(order))}
                        </p>
                        {order.status === "completed" && order.file && (
                          <NeonBtn outline style={{ padding: "7px 14px", fontSize: 12 }}>
                            <Download size={13} /> mp4 다운로드
                          </NeonBtn>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="lg:w-[420px]">
            <h2 style={{ ...T.h, fontSize: 19, color: "#fff", marginBottom: 18 }}>진행 단계</h2>
            <TimelineView
              activeStep={activeStep}
              setActiveStep={setViewingStep}
              selectedOrder={selectedOrder}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
