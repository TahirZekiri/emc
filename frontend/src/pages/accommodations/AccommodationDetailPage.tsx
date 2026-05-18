import { useState } from 'react';
import { Alert, Box, Button, Chip, Container, Divider, Grid, Paper, Snackbar, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useAccommodation } from '../../hooks/useAccommodation';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { reservationRepository } from '../../api/reservationRepository';

export default function AccommodationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useAccommodation(Number(id));
  const [saving, setSaving] = useState(false);
  const [snack, setSnack] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

  const handleReserve = async () => {
    if (!data) return;
    setSaving(true);
    try {
      await reservationRepository.reserve(data.id);
      setSnack({ message: 'Reservation created.', severity: 'success' });
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setSnack({ message: msg ?? 'Failed to create reservation.', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/accommodations')} sx={{ mb: 2 }}>
        Back
      </Button>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && data && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Typography variant="h4" fontWeight={700}>{data.name}</Typography>
            <Box display="flex" gap={1} alignItems="center">
              <Chip
                label={data.isRented ? 'Rented' : 'Available'}
                color={data.isRented ? 'warning' : 'success'}
                variant="outlined"
              />
              <Button variant="contained" onClick={handleReserve} disabled={saving}>
                Add Reservation
              </Button>
            </Box>
          </Box>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Category</Typography>
              <Chip label={data.category} size="small" sx={{ mt: 0.5 }} />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Condition</Typography>
              <Chip
                label={data.condition}
                size="small"
                color={data.condition === 'GOOD' ? 'success' : 'error'}
                sx={{ mt: 0.5 }}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Total Rooms</Typography>
              <Typography variant="body1">{data.numRooms}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Available Rooms</Typography>
              <Typography variant="body1">{data.availableRooms}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Created</Typography>
              <Typography variant="body1">{new Date(data.createdAt).toLocaleDateString()}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Last Updated</Typography>
              <Typography variant="body1">{new Date(data.updatedAt).toLocaleDateString()}</Typography>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" fontWeight={600} mb={2}>Host</Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Name</Typography>
              <Typography
                variant="body1"
                sx={{ cursor: 'pointer', color: 'primary.main', textDecoration: 'underline' }}
                onClick={() => navigate(`/hosts/${data.host.id}`)}
              >
                {data.host.name} {data.host.surname}
              </Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Country</Typography>
              <Typography
                variant="body1"
                sx={{ cursor: 'pointer', color: 'primary.main', textDecoration: 'underline' }}
                onClick={() => navigate(`/countries/${data.host.country.id}`)}
              >
                {data.host.country.name}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      )}

      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack?.severity} onClose={() => setSnack(null)}>
          {snack?.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
