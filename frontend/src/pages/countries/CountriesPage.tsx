import {
  Container, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCountries } from '../../hooks/useCountries';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

export default function CountriesPage() {
  const { data, loading, error } = useCountries();
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Typography variant="h4" fontWeight={700} mb={3}>Countries</Typography>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Continent</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((country) => (
                <TableRow
                  key={country.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/countries/${country.id}`)}
                >
                  <TableCell>{country.name}</TableCell>
                  <TableCell>{country.continent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}
