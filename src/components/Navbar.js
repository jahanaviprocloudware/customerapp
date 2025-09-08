import {
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Typography,
  Button,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SyncIcon from "@mui/icons-material/Sync";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar({ onCart, onSync }) {
  // getting cart item count and outbox count from redux store
  const count = useSelector((state) => state.cart.items.length);
  const outbox = useSelector((state) => state.cart.outbox.length);
  const loc = useLocation();
// animation variants for navigation links
  const linkVariants = {
    hover: { scale: 1.2, color: "#FFD700" },
    tap: { scale: 0.95 },
  };

  return (
    <>
    <AppBar position="sticky">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, display: "flex", gap: 2 }}>
          <Typography variant="h5" sx={{ flexGrow: 1, display: "flex", gap: 2 }}>My CusTomEr ApP</Typography>
          <motion.div whileHover="hover" whileTap="tap" variants={linkVariants}>
            <Button component={Link} to="/menu" color="inherit" aria-label="Home">
              Home
            </Button>
          </motion.div>

          <motion.div whileHover="hover" whileTap="tap" variants={linkVariants}>
            <Button component={Link} to="/kitchen" color="inherit" aria-label="Kitchen">
              Kitchen
            </Button>
          </motion.div>

          <motion.div whileHover="hover" whileTap="tap" variants={linkVariants}>
            <Button component={Link} to="/history" color="inherit" aria-label="History">
              History
            </Button>
          </motion.div>
        </Typography>

        {loc.pathname === "/menu" && (
          <>
            <motion.div
              initial={{ rotate: 0 }}
              animate={outbox > 0 ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 1 }}
            >
              <IconButton color="inherit" onClick={onSync}>
                <Badge badgeContent={outbox || null} color="error">
                  <SyncIcon />
                </Badge>
              </IconButton>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <IconButton aria-label="Cart" onClick={onCart}>
                <Badge badgeContent={count} color="secondary">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>
            </motion.div>
          </>
        )}
      </Toolbar>
    </AppBar>
    </>
  );
}
