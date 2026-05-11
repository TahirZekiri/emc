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
import { useHosts } from '../../hooks/useHosts';
import { useCountries } from '../../hooks/useCountries';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import HostFormDialog from './HostFormDialog';
import type { Host, HostRequest } from '../../types';

type Snack = { message: string; severity: 'success' | 'error' };

export default function HostsPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Host | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [snack, setSnack] = useState<Snack | null>(null);

  const { role } = useAuth();
  const isAdmin = role === 'ADMIN';
  const navigate = useNavigate();

  const { data, loading, error, create, update, remove } = useHosts();
  const { data: countries } = useCountries();

  const handleOpenEdit = (host: Host, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditTarget(host);
    setFormOpen(true);
  };

  const handleFormSubmit = async (req: HostRequest) => {
    if (editTarget) {
      await update(editTarget.id, req);
      setSnack({ message: 'Host updated.', severity: 'success' });
    } else {
      await create(req);
      setSnack({ message: 'Host created.', severity: 'success' });
    }
    setFormOpen(false);
    setEditTarget(null);
  };

  const handleDeleteConfirm = async () => {
    if (deleteId === null) return;
    setDeleteLoading(true);
    try {
      await remove(deleteId);
      setSnack({ message: 'Host deleted.', severity: 'success' });
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setSnack({ message: msg ?? 'Failed to delete host.', severity: 'error' });
    } finally {
      setDeleteId(null);
      setDeleteLoading(false);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Hosts</Typography>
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
                <TableCell>Surname</TableCell>
                <TableCell>Country</TableCell>
                <TableCell>Continent</TableCell>
                {isAdmin && <TableCell align="center">Actions</TableCell>}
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
                  {isAdmin && (
                    <TableCell
                      align="center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Tooltip title="Edit">
                        <IconButton size="small" onClick={(e) => handleOpenEdit(host, e)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={(e) => { e.stopPropagation(); setDeleteId(host.id); }}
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

      <HostFormDialog
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditTarget(null); }}
        onSubmit={handleFormSubmit}
        initial={editTarget}
        countries={countries}
      />

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Host"
        message="Are you sure you want to delete this host? This cannot be undone."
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
