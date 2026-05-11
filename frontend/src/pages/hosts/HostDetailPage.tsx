import { Box, Button, Container, Divider, Grid, Paper, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useHost } from '../../hooks/useHost';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function HostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useHost(Number(id));

  return (
    <Container maxWidth="sm">
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/hosts')} sx={{ mb: 2 }}>
        Back
      </Button>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && data && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            {data.name} {data.surname}
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">First Name</Typography>
              <Typography variant="body1">{data.name}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Last Name</Typography>
              <Typography variant="body1">{data.surname}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Country</Typography>
              <Typography
                variant="body1"
                sx={{ cursor: 'pointer', color: 'primary.main', textDecoration: 'underline' }}
                onClick={() => navigate(`/countries/${data.country.id}`)}
              >
                {data.country.name}
              </Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Continent</Typography>
              <Typography variant="body1">{data.country.continent}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Member Since</Typography>
              <Typography variant="body1">{new Date(data.createdAt).toLocaleDateString()}</Typography>
            </Grid>
          </Grid>

          <Box mt={3}>
            <Button variant="outlined" onClick={() => navigate('/accommodations?hostId=' + data.id)}>
              View Accommodations
            </Button>
          </Box>
        </Paper>
      )}
    </Container>
  );
}
