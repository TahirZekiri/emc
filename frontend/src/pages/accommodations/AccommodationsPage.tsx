import { useState } from 'react';
import {
  Box, Chip, Container, FormControl, InputLabel, MenuItem, Paper, Select,
  Table, TableBody, TableCell, TableContainer, TableHead, TablePagination,
  TableRow, Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAccommodations } from '../../hooks/useAccommodations';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import type { AccommodationCategory } from '../../types';

const CATEGORIES: AccommodationCategory[] = ['ROOM', 'HOUSE', 'FLAT', 'APARTMENT', 'HOTEL', 'MOTEL'];

export default function AccommodationsPage() {
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [category, setCategory] = useState<AccommodationCategory | ''>('');
  const navigate = useNavigate();

  const { data, loading, error } = useAccommodations(page, size, category || undefined);

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Accommodations</Typography>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={(e) => { setCategory(e.target.value as AccommodationCategory | ''); setPage(0); }}
          >
            <MenuItem value="">All</MenuItem>
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && data && (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Condition</TableCell>
                  <TableCell align="right">Total Rooms</TableCell>
                  <TableCell align="right">Available</TableCell>
                  <TableCell align="center">Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.content.map((a) => (
                  <TableRow
                    key={a.id}
                    hover
                    sx={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/accommodations/${a.id}`)}
                  >
                    <TableCell>{a.name}</TableCell>
                    <TableCell><Chip label={a.category} size="small" /></TableCell>
                    <TableCell>
                      <Chip
                        label={a.condition}
                        size="small"
                        color={a.condition === 'GOOD' ? 'success' : 'error'}
                      />
                    </TableCell>
                    <TableCell align="right">{a.numRooms}</TableCell>
                    <TableCell align="right">{a.availableRooms}</TableCell>
                    <TableCell align="center">
                      <Chip
                        label={a.isRented ? 'Rented' : 'Available'}
                        size="small"
                        color={a.isRented ? 'warning' : 'success'}
                        variant="outlined"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={data.totalElements}
            page={page}
            rowsPerPage={size}
            rowsPerPageOptions={[10]}
            onPageChange={(_, newPage) => setPage(newPage)}
          />
        </>
      )}
    </Container>
  );
}
