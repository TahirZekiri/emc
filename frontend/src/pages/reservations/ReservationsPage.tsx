import { Box, Card, CardContent, Chip, Container, Grid, Typography } from '@mui/material';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import { useReservations } from '../../hooks/useReservations';

export default function ReservationsPage() {
  const { data, loading, error } = useReservations();

  return (
    <Container maxWidth="lg">
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700}>
          Reservations
        </Typography>
        <Typography variant="body1" color="text.secondary">
          All active reservations in the system.
        </Typography>
      </Box>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && data && (
        <Grid container spacing={3}>
          {data.map((reservation) => (
            <Grid key={reservation.id} size={{ xs: 12, md: 6 }}>
              <Card elevation={3}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Typography variant="h6" fontWeight={700}>
                      {reservation.accommodationName}
                    </Typography>
                    <Chip label={`#${reservation.id}`} size="small" variant="outlined" />
                  </Box>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Reserved by
                  </Typography>
                  <Typography variant="body1" fontWeight={600} gutterBottom>
                    {reservation.username}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Reserved at
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {new Date(reservation.reservedAt).toLocaleString()}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Release at
                  </Typography>
                  <Typography variant="body1">
                    {new Date(reservation.releaseAt).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
