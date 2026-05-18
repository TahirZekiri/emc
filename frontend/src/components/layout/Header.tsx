import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { label: 'Accommodations', to: '/accommodations' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Hosts', to: '/hosts' },
  { label: 'Countries', to: '/countries' },
];

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{ textDecoration: 'none', color: 'inherit', fontWeight: 700, mr: 4 }}
        >
          AccommodationRental
        </Typography>

        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {isAuthenticated &&
            NAV_LINKS.map((link) => (
              <Button key={link.to} color="inherit" component={Link} to={link.to}>
                {link.label}
              </Button>
            ))}
        </Box>

        {isAuthenticated ? (
          <Button color="inherit" variant="outlined" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <Box display="flex" gap={1}>
            <Button color="inherit" component={Link} to="/register">
              Register
            </Button>
            <Button color="inherit" variant="outlined" component={Link} to="/login">
              Login
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
