import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cacheMenu, addItem } from "../redux/cartSlice";
import { Grid, Card, CardMedia, CardContent, Typography, Button, ToggleButtonGroup, ToggleButton } from "@mui/material";
import axios from "axios";
import { motion } from "framer-motion";
import ModifierDialog from "../components/ModifierDialog";

export default function MenuPage() {
  // fetching and displaying menu items with category filter and item customization
  const dispatch = useDispatch();
  const cached = useSelector(s => s.cart.lastMenu);
  const [menu, setMenu] = useState(cached);
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState(null);
  const cats = useMemo(() => ["All", ...Array.from(new Set(menu.map(m => m.category)))], [menu]);

  // loading menu from server or using cached version
  useEffect(() => {
    axios.get("/api/menu").then(res => {
      setMenu(res.data);
      dispatch(cacheMenu(res.data));
    }).catch(() => setMenu(cached));
  }, []);

  // filtering menu items based on selected category
  const list = cat === "All" ? menu : menu.filter(m => m.category === cat);

  return (
    <div style={{ padding: 12 }}>
      {/*  category filter buttons */}
      <ToggleButtonGroup exclusive value={cat} onChange={(_, v) => v && setCat(v)} aria-label="Category filter" sx={{ flexWrap: "wrap", mb: 2 }}>
        {cats.map(c => <ToggleButton key={c} value={c}>{c}</ToggleButton>)}
      </ToggleButtonGroup>
      <Grid container spacing={2}>
        {list.map(item => (
          <Grid key={item.id} item xs={12} sm={6} md={4} lg={3}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Card tabIndex={0} aria-label={item.name}>
                <CardMedia component="img" height="160" image={item.img} alt={item.name} />
                <CardContent>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography sx={{ mb: 1 }}>₹{item.price}</Typography>
                  <Button variant="outlined" onClick={() => setActive(item)} fullWidth>Customize</Button>
                  <Button sx={{ mt: 1 }} variant="contained" onClick={() => dispatch(addItem({ ...item, _localId: crypto.randomUUID(), qty: 1, modifiers: {} }))} fullWidth>Add</Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
      <ModifierDialog
        open={!!active}
        item={active}
        onClose={() => setActive(null)}
        onConfirm={(payload) => { dispatch(addItem(payload)); setActive(null); }}
      />
    </div>
  );
}
