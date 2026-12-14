import { createContext, useContext, useEffect, useState } from "react";

function useLS(key, init) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? init; } catch { return init; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(v)); }, [key, v]);
  return [v, setV];
}

const Ctx = createContext();
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [cart, setCart] = useLS("plantora_cart", []);
  const [favs, setFavs] = useLS("plantora_favs", []);
  const [orders, setOrders] = useLS("plantora_orders", []);
  const [profile, setProfile] = useLS("plantora_profile", { name: "Plantora Lover", email: "plantora@example.com", notif: true, marketing: true });

  const add = (id) => setCart((c) => c.find((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
  const setQty = (id, qty) => setCart((c) => c.map((i) => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const toggleFav = (id) => setFavs((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <Ctx.Provider value={{ cart, add, setQty, remove, clear: () => setCart([]), favs, toggleFav, count, orders, setOrders, profile, setProfile }}>
      {children}
    </Ctx.Provider>
  );
}

