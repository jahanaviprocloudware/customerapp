import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { Card, CardContent, Typography, Grid, Button, Chip, ToggleButtonGroup, ToggleButton, TextField } from "@mui/material";
import { motion } from "framer-motion";

export default function KitchenPage() {
    // state variables for orders, status filter, search query, and interval reference
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const tick = useRef(null);

  // function to load orders from server

  const load = () => axios.get("/api/orders").then(r => setOrders(r.data));
  useEffect(() => { load(); tick.current = setInterval(load, 2000); return () => clearInterval(tick.current); }, []);

  // filtering orders based on status and search query

  const filtered = useMemo(() => {
    const base = status === "All" ? orders : orders.filter(o => o.status === status);
    if (!query) return base;
    return base.filter(o => String(o.token || "").includes(query));
  }, [orders, status, query]);

  // function to change order status

  const change = async (id, next) => {
    await axios.patch(`/api/orders/${id}`, { status: next });
    load();
  };

  // function to calculate remaining time for order completion
  const datefun = (o) => {
    const mins = 8;
    const elapsed = Math.floor((Date.now() - o.createdAt) / 60000);
    return `${Math.max(0, mins - elapsed)}m`;
  };

  return (
    <div style={{ padding: 12 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
        {/*  status filter buttons and search input */}
        <ToggleButtonGroup exclusive value={status} onChange={(_, v) => v && setStatus(v)}>
          {["All", "Pending", "Preparing", "Ready", "Completed"].map(s => <ToggleButton key={s} value={s}>{s}</ToggleButton>)}
        </ToggleButtonGroup>
        <TextField placeholder="Filter by pickup token" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <Grid container spacing={2}>
        {/* displaying filtered orders */}
        {filtered.map(o => (
          <Grid item xs={12} md={6} lg={4} key={o.id}>
            <motion.div initial={{ opacity: .7, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Card sx={{ borderLeft: o.priority ? "6px solid #d32f2f" : "6px solid transparent" }}>
                <CardContent>
                  <Typography variant="h6">Order #{o.id} {o.priority && <Chip color="error" size="small" label="Priority" />}</Typography>
                  <Typography variant="body2">Elapsed: {Math.floor((Date.now() - o.createdAt) / 60000)}m: {datefun(o)}</Typography>
                  <ul style={{ marginTop: 8 }}>
                    {o.items.map((i, idx) => (
                      <li key={idx}>
                        {i.name} x{i.qty || 1} {i.modifiers && Object.keys(i.modifiers).length > 0 ? `• ${Object.entries(i.modifiers).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`).join(" • ")}` : ""}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    {o.status === "Pending" && <Button variant="contained" onClick={() => change(o.id, "Preparing")}>Preparing</Button>}
                    {o.status === "Preparing" && <Button variant="contained" onClick={() => change(o.id, "Ready")}>Ready</Button>}
                    {o.status === "Ready" && <Button variant="contained" onClick={() => change(o.id, "Completed")}>Complete</Button>}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
