import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccommodationsPage from './pages/accommodations/AccommodationsPage';
import AccommodationDetailPage from './pages/accommodations/AccommodationDetailPage';
import ReservationsPage from './pages/reservations/ReservationsPage';
import HostsPage from './pages/hosts/HostsPage';
import HostDetailPage from './pages/hosts/HostDetailPage';
import CountriesPage from './pages/countries/CountriesPage';
import CountryDetailPage from './pages/countries/CountryDetailPage';

const theme = createTheme({
  palette: {
    primary: { main: '#1565c0' },
  },
});

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'accommodations', element: <AccommodationsPage /> },
          { path: 'accommodations/:id', element: <AccommodationDetailPage /> },
          { path: 'reservations', element: <ReservationsPage /> },
          { path: 'hosts', element: <HostsPage /> },
          { path: 'hosts/:id', element: <HostDetailPage /> },
          { path: 'countries', element: <CountriesPage /> },
          { path: 'countries/:id', element: <CountryDetailPage /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}
