import { createSlice, nanoid } from "@reduxjs/toolkit";

const persistedCart = JSON.parse(localStorage.getItem("cart") || "[]");
const persistedHistory = JSON.parse(localStorage.getItem("history") || "[]");
const persistedOutbox = JSON.parse(localStorage.getItem("outbox") || "[]");

const initialState = {
  items: persistedCart,
  history: persistedHistory,
  outbox: persistedOutbox,
  lastMenu: JSON.parse(localStorage.getItem("lastMenu") || "[]")
};

const save = (state) => {
  localStorage.setItem("cart", JSON.stringify(state.items));
  localStorage.setItem("history", JSON.stringify(state.history));
  localStorage.setItem("outbox", JSON.stringify(state.outbox));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //making cacheMenu action to cache last menu
    cacheMenu: (state, action) => {
      state.lastMenu = action.payload;
      localStorage.setItem("lastMenu", JSON.stringify(state.lastMenu));
    },
    //making addItem action to add item to cart
    addItem: (state, action) => {
      state.items.push({ ...action.payload });
      save(state);
    },
    //making removeItem action to remove item from cart
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i._localId !== action.payload);
      save(state);
    },
    //making changeQty action to change quantity of item in cart
    changeQty: (state, action) => {
      const { id, qty } = action.payload;
      const it = state.items.find(i => i._localId === id);
      if (it) it.qty = Math.max(1, qty);
      save(state);
    },
    // making placeOrderLocal action to place order locally
    placeOrderLocal: (state, action) => {
      const id = Date.now();
      const order = { id, clientId: nanoid(), items: state.items, status: "Pending", priority: action.payload?.priority || false, createdAt: Date.now() };
      state.history.unshift(order);
      state.outbox.push(order);
      state.items = [];
      save(state);
    },
    //making syncOrderSuccess action to sync order with server
    syncOrderSuccess: (state, action) => {
      const { clientId, serverId } = action.payload;
      const out = state.outbox.find(o => o.clientId === clientId);
      if (out) out.synced = true;
      const hist = state.history.find(o => o.clientId === clientId);
      if (hist) { hist.synced = true; hist.serverId = serverId; }
      state.outbox = state.outbox.filter(o => !o.synced);
      save(state);
    },
    //making applyServerStatus action to update order status from server
    applyServerStatus: (state, action) => {
      const { id, status } = action.payload;
      const h = state.history.find(o => (o.serverId || o.id) === id);
      if (h) h.status = status;
      save(state);
    }
  }
});

export const { cacheMenu, addItem, removeItem, changeQty, placeOrderLocal, syncOrderSuccess, applyServerStatus } = cartSlice.actions;
export default cartSlice.reducer;
