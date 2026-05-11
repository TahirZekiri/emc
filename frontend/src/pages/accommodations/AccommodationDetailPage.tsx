import { Box, Button, Chip, Container, Divider, Grid, Paper, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useAccommodation } from '../../hooks/useAccommodation';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function AccommodationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useAccommodation(Number(id));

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
            <Chip
              label={data.isRented ? 'Rented' : 'Available'}
              color={data.isRented ? 'warning' : 'success'}
              variant="outlined"
            />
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
    </Container>
  );
}
