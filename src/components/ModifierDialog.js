import { Dialog, DialogTitle, DialogContent, DialogActions, Button, FormGroup, FormControlLabel, Checkbox, RadioGroup, Radio, Typography, TextField } from "@mui/material";
import { useState } from "react";

export default function ModifierDialog({ open, onClose, item, onConfirm }) {
  // setting up state for selected modifiers and quantity
  const [mods, setMods] = useState({});
  const [qty, setQty] = useState(1);
// if no item is selected, return null
  if (!item) return null;
// function to handle toggling of modifier options
  const toggle = (groupId, option, type) => {
    if (type === "single") setMods({ ...mods, [groupId]: option });
    else {
      const cur = new Set(mods[groupId] || []);
      cur.has(option) ? cur.delete(option) : cur.add(option);
      setMods({ ...mods, [groupId]: [...cur] });
    }
  };
// function to handle confirmation of selected modifiers and quantity
  const confirm = () => {
    onConfirm({
      _localId: crypto.randomUUID(),
      id: item.id,
      name: item.name,
      price: item.price,
      img: item.img,
      qty,
      modifiers: mods
    });
  };

  return (
    <>
    <Dialog open={open} onClose={onClose} aria-labelledby="modifiers-title">
      <DialogTitle id="modifiers-title">{item.name}</DialogTitle>
      <DialogContent dividers>
        {item.modifiers?.map(group => (
          <div key={group.id} style={{ marginBottom: 12 }}>
            <Typography variant="subtitle2">{group.label}</Typography>
            {group.type === "single" ? (
              <RadioGroup
                value={mods[group.id] || ""}
                onChange={(e) => toggle(group.id, e.target.value, "single")}
              >
                {group.options.map(o => (
                  <FormControlLabel key={o.v} value={o.v} control={<Radio />} label={o.v} />
                ))}
              </RadioGroup>
            ) : (
              <FormGroup>
                {group.options.map(o => (
                  <FormControlLabel
                    key={o.v}
                    control={
                      <Checkbox
                        checked={(mods[group.id] || []).includes(o.v)}
                        onChange={() => toggle(group.id, o.v, "multi")}
                      />
                    }
                    label={o.v}
                  />
                ))}
              </FormGroup>
            )}
          </div>
        ))}
        <TextField
          label="Quantity"
          type="number"
          inputProps={{ min: 1 }}
          value={qty}
          onChange={(e) => setQty(parseInt(e.target.value || "1", 10))}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={confirm}>Add</Button>
      </DialogActions>
    </Dialog>
    </>
  );
}
