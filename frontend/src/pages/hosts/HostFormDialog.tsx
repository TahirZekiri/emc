import { useEffect, useState } from 'react';
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle,
  FormControl, InputLabel, MenuItem, Select, TextField,
} from '@mui/material';
import type { Country, Host, HostRequest } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (req: HostRequest) => Promise<void>;
  initial?: Host | null;
  countries: Country[];
}

const DEFAULT: HostRequest = { name: '', surname: '', countryId: 0 };

export default function HostFormDialog({ open, onClose, onSubmit, initial, countries }: Props) {
  const [form, setForm] = useState<HostRequest>(DEFAULT);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (initial) {
      setForm({ name: initial.name, surname: initial.surname, countryId: initial.country.id });
    } else {
      setForm({ ...DEFAULT, countryId: countries[0]?.id ?? 0 });
    }
  }, [open, initial, countries]);

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.surname.trim() || !form.countryId) {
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
      <DialogTitle>{initial ? 'Edit Host' : 'Add Host'}</DialogTitle>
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
          label="Surname"
          value={form.surname}
          onChange={(e) => setForm({ ...form, surname: e.target.value })}
          required
          fullWidth
        />
        <FormControl fullWidth>
          <InputLabel>Country</InputLabel>
          <Select
            value={form.countryId || ''}
            label="Country"
            onChange={(e) => setForm({ ...form, countryId: Number(e.target.value) })}
          >
            {countries.map((c) => (
              <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
            ))}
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
