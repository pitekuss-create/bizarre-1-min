import { createContext, useContext, useState, useCallback } from "react";
import { INIT_ORDERS } from "../constants/orders";

const AppContext = createContext(null);

const INIT_USERS = [
  { id: 1, email: "admin@test.com", password: "admin123", name: "관리자", role: "admin" },
];

export function AppProvider({ children }) {
  const [users, setUsers] = useState(INIT_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const [orders, setOrders] = useState(INIT_ORDERS);

  const registerUser = useCallback((email, password, name = "") => {
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) return false;
    const id = Math.max(...users.map((u) => u.id), 0) + 1;
    const newUser = { id, email, password, name, role: "client" };
    setUsers((prev) => [...prev, newUser]);
    return true;
  }, [users]);

  const loginUser = useCallback((email, password) => {
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return false;
    const { password: _, ...safeUser } = user;
    setCurrentUser(safeUser);
    return true;
  }, [users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const addOrder = useCallback((orderData) => {
    let newOrder;
    setOrders((prev) => {
      const maxNum = prev.reduce((max, o) => {
        const m = o.id?.match(/BZ-0*(\d+)/);
        return m ? Math.max(max, parseInt(m[1], 10)) : max;
      }, 0);
      const id = `BZ-${String(maxNum + 1).padStart(3, "0")}`;
      const date = new Date().toISOString().slice(0, 10);
      newOrder = { ...orderData, id, date, status: "deposit_pending" };
      return [newOrder, ...prev];
    });
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        orders,
        registerUser,
        loginUser,
        logout,
        addOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
