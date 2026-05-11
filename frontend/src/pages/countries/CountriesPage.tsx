import { useState } from 'react';
import {
  Alert, Box, Button, Container, IconButton, Paper, Snackbar,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Tooltip, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { useCountries } from '../../hooks/useCountries';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import CountryFormDialog from './CountryFormDialog';
import type { Country, CountryRequest } from '../../types';

type Snack = { message: string; severity: 'success' | 'error' };

export default function CountriesPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Country | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [snack, setSnack] = useState<Snack | null>(null);

  const { role } = useAuth();
  const isAdmin = role === 'ADMIN';
  const navigate = useNavigate();

  const { data, loading, error, create, update, remove } = useCountries();

  const handleOpenEdit = (country: Country, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditTarget(country);
    setFormOpen(true);
  };

  const handleFormSubmit = async (req: CountryRequest) => {
    if (editTarget) {
      await update(editTarget.id, req);
      setSnack({ message: 'Country updated.', severity: 'success' });
    } else {
      await create(req);
      setSnack({ message: 'Country created.', severity: 'success' });
    }
    setFormOpen(false);
    setEditTarget(null);
  };

  const handleDeleteConfirm = async () => {
    if (deleteId === null) return;
    setDeleteLoading(true);
    try {
      await remove(deleteId);
      setSnack({ message: 'Country deleted.', severity: 'success' });
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setSnack({ message: msg ?? 'Failed to delete country.', severity: 'error' });
    } finally {
      setDeleteId(null);
      setDeleteLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Countries</Typography>
        {isAdmin && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => { setEditTarget(null); setFormOpen(true); }}
          >
            Add
          </Button>
        )}
      </Box>

      {loading && <LoadingSpinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Continent</TableCell>
                {isAdmin && <TableCell align="center">Actions</TableCell>}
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
                  {isAdmin && (
                    <TableCell
                      align="center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Tooltip title="Edit">
                        <IconButton size="small" onClick={(e) => handleOpenEdit(country, e)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={(e) => { e.stopPropagation(); setDeleteId(country.id); }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <CountryFormDialog
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditTarget(null); }}
        onSubmit={handleFormSubmit}
        initial={editTarget}
      />

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Country"
        message="Are you sure you want to delete this country? This cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
        loading={deleteLoading}
      />

      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack?.severity} onClose={() => setSnack(null)}>
          {snack?.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
