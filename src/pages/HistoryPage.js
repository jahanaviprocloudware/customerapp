import { useSelector } from "react-redux";
import { List, ListItem, ListItemText, Chip, Typography, Divider } from "@mui/material";

export default function HistoryPage() {
  // getting order history from redux store
  const history = useSelector(s => s.cart.history);

  return (
    <div style={{ padding: 12 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>Your Orders</Typography>
      <Divider sx={{ mb: 2 }} />
      <List>
        {history.map(o => (
          <ListItem key={o.id} divider>
            <ListItemText
              primary={`Order #${o.serverId || o.id}`}
              secondary={`Items: ${o.items.length} • ${new Date(o.createdAt).toLocaleTimeString()}`}
            />
            <Chip label={o.status} color={o.status === "Completed" ? "success" : o.status === "Ready" ? "primary" : o.status === "Preparing" ? "warning" : "default"} />
          </ListItem>
        ))}
      </List>
    </div>
  );
}
