import { Drawer, List, ListItem, ListItemText, IconButton, Typography, Button, Divider, TextField } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, changeQty, placeOrderLocal } from "../redux/cartSlice";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ open, setOpen }) {
  // setting up redux hooks and navigation
  const dispatch = useDispatch();
  const items = useSelector(s => s.cart.items);
  const navigate = useNavigate();
  // calculating total price of items in cart
  const total = items.reduce((a, b) => a + b.price * (b.qty || 1), 0);

  return (
    <>
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{ width: 360, padding: 16 }}
        role="dialog"
        aria-label="Cart Drawer"
      >
        <div className="drawer-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
        <Typography variant="h6">Order Preview</Typography>
          </div>
          <div onClick={() => setOpen(false)}><Button>x</Button></div>
        </div>
        <Divider sx={{ my: 1 }} />
        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Typography tabIndex={0}>Cart is empty</Typography>
          </motion.div>
        ) : (
          <>
            <List>
              <AnimatePresence>
                {items.map(i => (
                  <motion.div
                    key={i._localId}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ListItem
                      secondaryAction={
                        <IconButton aria-label="remove" onClick={() => dispatch(removeItem(i._localId))}>
                          <DeleteIcon />
                        </IconButton>
                      }
                    >
                      <ListItemText
                        primary={`${i.name} x${i.qty || 1}`}
                        secondary={Object.entries(i.modifiers || {})
                          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
                          .join(" • ")}
                      />
                      <TextField
                        aria-label="Quantity"
                        type="number"
                        size="small"
                        value={i.qty || 1}
                        onChange={(e) => dispatch(changeQty({ id: i._localId, qty: parseInt(e.target.value || "1", 10) }))}
                        sx={{ width: 72, mr: 1 }}
                        inputProps={{ min: 1 }}
                      />
                      <Typography sx={{ minWidth: 64, textAlign: "right" }}>₹{(i.price * (i.qty || 1)).toFixed(2)}</Typography>
                    </ListItem>
                  </motion.div>
                ))}
              </AnimatePresence>
            </List>
            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle1">Total: ${total.toFixed(2)}</Typography>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              {/* dispatching placeOrderLocal action on button click */}
              <Button
                sx={{ mt: 1 }}
                variant="contained"
                fullWidth
                onClick={() => { dispatch(placeOrderLocal({ priority: false })); setOpen(false); navigate("/success");
}}
              >
                Place Order
              </Button>
            </motion.div>
          </>
        )}
      </motion.div>
    </Drawer>
    </>
  );
}
