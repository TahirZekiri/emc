import { useState } from 'react';
import {
  Alert, Box, Button, Chip, Container, FormControl, IconButton, InputLabel,
  MenuItem, Paper, Select, Snackbar, Table, TableBody, TableCell,
  TableContainer, TableHead, TablePagination, TableRow, Tooltip, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { useAccommodations } from '../../hooks/useAccommodations';
import { useHosts } from '../../hooks/useHosts';
import { accommodationRepository } from '../../api/accommodationRepository';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import AccommodationFormDialog from './AccommodationFormDialog';
import type { Accommodation, AccommodationCategory, AccommodationRequest } from '../../types';

const CATEGORIES: AccommodationCategory[] = ['ROOM', 'HOUSE', 'FLAT', 'APARTMENT', 'HOTEL', 'MOTEL'];

type Snack = { message: string; severity: 'success' | 'error' };

export default function AccommodationsPage() {
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [category, setCategory] = useState<AccommodationCategory | ''>('');
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Accommodation | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [snack, setSnack] = useState<Snack | null>(null);

  const { role } = useAuth();
  const isAdmin = role === 'ADMIN';
  const navigate = useNavigate();

  const { data, loading, error, create, update, remove } = useAccommodations(
    page,
    size,
    category || undefined,
  );
  const { data: hosts } = useHosts();

  const handleOpenCreate = () => {
    setEditTarget(null);
    setFormOpen(true);
  };

  const handleOpenEdit = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const acc = await accommodationRepository.findById(id);
      setEditTarget(acc);
      setFormOpen(true);
    } catch {
      setSnack({ message: 'Failed to load accommodation details.', severity: 'error' });
    }
  };

  const handleFormSubmit = async (req: AccommodationRequest) => {
    if (editTarget) {
      await update(editTarget.id, req);
      setSnack({ message: 'Accommodation updated.', severity: 'success' });
    } else {
      await create(req);
      setSnack({ message: 'Accommodation created.', severity: 'success' });
    }
    setFormOpen(false);
    setEditTarget(null);
  };

  const handleDeleteConfirm = async () => {
    if (deleteId === null) return;
    setDeleteLoading(true);
    try {
      await remove(deleteId);
      setSnack({ message: 'Accommodation deleted.', severity: 'success' });
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setSnack({ message: msg ?? 'Failed to delete accommodation.', severity: 'error' });
    } finally {
      setDeleteId(null);
      setDeleteLoading(false);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Accommodations</Typography>
        <Box display="flex" gap={2} alignItems="center">
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => {
                setCategory(e.target.value as AccommodationCategory | '');
                setPage(0);
              }}
            >
              <MenuItem value="">All</MenuItem>
              {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </Select>
          </FormControl>
          {isAdmin && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenCreate}>
              Add
            </Button>
          )}
        </Box>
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
                  {isAdmin && <TableCell align="center">Actions</TableCell>}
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
                    {isAdmin && (
                      <TableCell
                        align="center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={(e) => handleOpenEdit(a.id, e)}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={(e) => { e.stopPropagation(); setDeleteId(a.id); }}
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

      <AccommodationFormDialog
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditTarget(null); }}
        onSubmit={handleFormSubmit}
        initial={editTarget}
        hosts={hosts}
      />

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Accommodation"
        message="Are you sure you want to delete this accommodation? This cannot be undone."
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
