import {
  Container, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useHosts } from '../../hooks/useHosts';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

export default function HostsPage() {
  const { data, loading, error } = useHosts();
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" fontWeight={700} mb={3}>Hosts</Typography>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Surname</TableCell>
                <TableCell>Country</TableCell>
                <TableCell>Continent</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((host) => (
                <TableRow
                  key={host.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/hosts/${host.id}`)}
                >
                  <TableCell>{host.name}</TableCell>
                  <TableCell>{host.surname}</TableCell>
                  <TableCell>{host.country.name}</TableCell>
                  <TableCell>{host.country.continent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}
