import { Button, Container, Divider, Grid, Paper, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useCountry } from '../../hooks/useCountry';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function CountryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useCountry(Number(id));

  return (
    <Container maxWidth="sm">
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/countries')} sx={{ mb: 2 }}>
        Back
      </Button>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && data && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight={700} mb={2}>{data.name}</Typography>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Country Name</Typography>
              <Typography variant="body1">{data.name}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography variant="subtitle2" color="text.secondary">Continent</Typography>
              <Typography variant="body1">{data.continent}</Typography>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
}
