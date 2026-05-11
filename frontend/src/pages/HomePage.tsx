import { Box, Button, Container, Grid, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import ApartmentIcon from '@mui/icons-material/Apartment';
import PeopleIcon from '@mui/icons-material/People';
import PublicIcon from '@mui/icons-material/Public';

const CARDS = [
  { label: 'Accommodations', to: '/accommodations', icon: <ApartmentIcon fontSize="large" />, description: 'Browse all available accommodations.' },
  { label: 'Hosts', to: '/hosts', icon: <PeopleIcon fontSize="large" />, description: 'View all registered hosts.' },
  { label: 'Countries', to: '/countries', icon: <PublicIcon fontSize="large" />, description: 'Explore all countries.' },
];

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Accommodation Rental
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Find and manage rental accommodations across the world.
        </Typography>
      </Box>

      <Grid container spacing={3} justifyContent="center">
        {CARDS.map((card) => (
          <Grid key={card.to} size={{ xs: 12, sm: 4 }}>
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center', height: '100%' }}>
              <Box color="primary.main" mb={1}>{card.icon}</Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                {card.label}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {card.description}
              </Typography>
              <Button variant="contained" component={Link} to={card.to} size="small">
                View
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
