import { useEffect, useState } from 'react';
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField,
} from '@mui/material';
import type { Country, CountryRequest } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (req: CountryRequest) => Promise<void>;
  initial?: Country | null;
}

const DEFAULT: CountryRequest = { name: '', continent: '' };

export default function CountryFormDialog({ open, onClose, onSubmit, initial }: Props) {
  const [form, setForm] = useState<CountryRequest>(DEFAULT);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setForm(initial ? { name: initial.name, continent: initial.continent } : DEFAULT);
  }, [open, initial]);

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.continent.trim()) {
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
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>{initial ? 'Edit Country' : 'Add Country'}</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          fullWidth
        />
        <TextField
          label="Continent"
          value={form.continent}
          onChange={(e) => setForm({ ...form, continent: e.target.value })}
          required
          fullWidth
        />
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
