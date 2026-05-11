import { useEffect, useState } from 'react';
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle,
  FormControl, InputLabel, MenuItem, Select, TextField,
} from '@mui/material';
import type {
  Accommodation, AccommodationCategory, AccommodationCondition,
  AccommodationRequest, Host,
} from '../../types';

const CATEGORIES: AccommodationCategory[] = ['ROOM', 'HOUSE', 'FLAT', 'APARTMENT', 'HOTEL', 'MOTEL'];
const CONDITIONS: AccommodationCondition[] = ['GOOD', 'BAD'];

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (req: AccommodationRequest) => Promise<void>;
  initial?: Accommodation | null;
  hosts: Host[];
}

const DEFAULT: AccommodationRequest = {
  name: '',
  category: 'ROOM',
  hostId: 0,
  numRooms: 1,
  condition: 'GOOD',
};

export default function AccommodationFormDialog({ open, onClose, onSubmit, initial, hosts }: Props) {
  const [form, setForm] = useState<AccommodationRequest>(DEFAULT);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (initial) {
      setForm({
        name: initial.name,
        category: initial.category,
        hostId: initial.host.id,
        numRooms: initial.numRooms,
        condition: initial.condition,
      });
    } else {
      setForm({ ...DEFAULT, hostId: hosts[0]?.id ?? 0 });
    }
  }, [open, initial, hosts]);

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.hostId || form.numRooms < 1) {
      setError('Please fill in all required fields.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSubmit(form);
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg ?? 'Operation failed.');
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initial ? 'Edit Accommodation' : 'Add Accommodation'}</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          fullWidth
        />
        <FormControl fullWidth>
          <InputLabel>Category</InputLabel>
          <Select
            value={form.category}
            label="Category"
            onChange={(e) => setForm({ ...form, category: e.target.value as AccommodationCategory })}
          >
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel>Host</InputLabel>
          <Select
            value={form.hostId || ''}
            label="Host"
            onChange={(e) => setForm({ ...form, hostId: Number(e.target.value) })}
          >
            {hosts.map((h) => (
              <MenuItem key={h.id} value={h.id}>{h.name} {h.surname}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Number of Rooms"
          type="number"
          value={form.numRooms}
          onChange={(e) => setForm({ ...form, numRooms: Number(e.target.value) })}
          inputProps={{ min: 1 }}
          required
          fullWidth
        />
        <FormControl fullWidth>
          <InputLabel>Condition</InputLabel>
          <Select
            value={form.condition}
            label="Condition"
            onChange={(e) => setForm({ ...form, condition: e.target.value as AccommodationCondition })}
          >
            {CONDITIONS.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
