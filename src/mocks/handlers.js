import { http, HttpResponse } from "msw";
import menu from "../api/menu";

let orders = [];
let seq = 100;

export const handlers = [
  // handler for fetching menu items
  http.get("/api/menu", () => HttpResponse.json(menu)),
  // handler for fetching orders
  http.get("/api/orders", () => HttpResponse.json(orders.slice().sort((a,b)=>b.createdAt-a.createdAt))),
  // handler for placing a new order
  http.post("/api/orders", async ({ request }) => {
    const data = await request.json();
    const id = seq++;
    const serverOrder = { id, items: data.items || [], status: data.status || "Pending", priority: !!data.priority, createdAt: Date.now(), token: data.token || id };
    orders.unshift(serverOrder);
    return HttpResponse.json({ id });
  }),
  // handler for updating order status
  http.put("/api/orders/:id", async ({ params, request }) => {
    const { id } = params;
    const body = await request.json();
    const o = orders.find(x => String(x.id) === String(id));
    if (o && body.status) o.status = body.status;
    return HttpResponse.json(o || {});
  })
];
