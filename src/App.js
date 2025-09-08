import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import MenuPage from "./pages/MenuPage";
import KitchenPage from "./pages/KitchenPage";
import HistoryPage from "./pages/HistoryPage";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { syncOrderSuccess, applyServerStatus } from "./redux/cartSlice";
import { AnimatePresence, motion } from "framer-motion";
import OrderSuccessPage from "./components/SuceesPage";

export default function App() {
  const [open, setOpen] = useState(false);
  const outbox = useSelector((s) => s.cart.outbox);
  const history = useSelector((s) => s.cart.history);
  const dispatch = useDispatch();

  // function to sync orders with server
  const sync = async () => {
    for (const o of outbox) {
      try {
        const res = await axios.post("/api/orders", {
          items: o.items,
          priority: o.priority,
          token: o.id,
        });
        dispatch(
          syncOrderSuccess({ clientId: o.clientId, serverId: res.data.id })
        );
      } catch {}
    }
  };
// periodically checking for order status updates from server
  useEffect(() => {
    const iv = setInterval(async () => {
      try {
        const res = await axios.get("/api/orders");
        const map = new Map(res.data.map((o) => [o.id, o.status]));
        for (const h of history) {
          const id = h.serverId || h.id;
          if (map.has(id) && map.get(id) !== h.status) {
            dispatch(applyServerStatus({ id, status: map.get(id) }));
          }
        }
      } catch {}
    }, 2000);
    return () => clearInterval(iv);
  }, [history, dispatch]);

  return (
    <Router>
      <Navbar onCart={() => setOpen(true)} onSync={sync} outbox={outbox} />
      <AnimatePresence mode="wait">
        <motion.div
          key={window.location.pathname}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Routes>
            <Route path="/" element={<MenuPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/kitchen" element={<KitchenPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/success" element={<OrderSuccessPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <CartDrawer open={open} setOpen={setOpen} />
    </Router>
  );
}
