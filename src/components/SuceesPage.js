import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Link } from "react-router-dom";


export default function OrderSuccessPage() {
  return (
    <>
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
        textAlign: "center",
        padding: 4
      }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1.2 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <CheckCircleOutlineIcon sx={{ fontSize: 120, color: "#fff" }} />
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <Typography variant="h3" sx={{ color: "#fff", mt: 2 }}>
          Your Order Has Been Placed!
        </Typography>
        <Typography variant="subtitle1" sx={{ color: "#fff", mt: 1 }}>
          Thank you for ordering. Sit back and relax while we prepare your food.
        </Typography>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Button
          component={Link}
          to="/menu"
          variant="contained"
          color="secondary"
          sx={{ mt: 4, px: 4, py: 1.5, fontSize: "1.1rem" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Back to Menu
        </Button>
      </motion.div>
    </Box>
    </>
  );
}
