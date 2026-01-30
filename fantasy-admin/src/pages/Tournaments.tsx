// src/pages/Tournaments.tsx
import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Grid,
    MenuItem,
    Chip
} from '@mui/material';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Visibility as ViewIcon
} from '@mui/icons-material';
import { useAdmin } from '../context/AdminContext';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { INDIAN_STATES, DISTRICTS } from '../constants/locations';

export const Tournaments: React.FC = () => {
    const { tournaments, createTournament } = useAdmin();
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        state: 'Rajasthan',
        district: 'Jaipur',
        village: '',
        groundName: '',
        entryFee: '',
        prizePool: '',
        totalSpots: '',
        overs: '20',
        startDate: ''
    });

    const columns: GridColDef[] = [
        { field: 'name', headerName: 'Tournament Name', width: 250 },
        {
            field: 'location', headerName: 'Location', width: 200,
            valueGetter: (params: any) => `${params.row.location.village}, ${params.row.location.district}`
        },
        {
            field: 'status', headerName: 'Status', width: 120,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color={params.value === 'LIVE' ? 'error' : params.value === 'UPCOMING' ? 'warning' : 'success'}
                    size="small"
                />
            )
        },
        {
            field: 'filledSpots', headerName: 'Entries', width: 120,
            renderCell: (params) => `${params.row.filledSpots}/${params.row.totalSpots}`
        },
        {
            field: 'economics', headerName: 'Prize Pool', width: 150,
            valueGetter: (params) => `₹${params.row.economics.prizePool.toLocaleString()}`
        },
        {
            field: 'actions', headerName: 'Actions', width: 150, sortable: false,
            renderCell: () => (
                <Box>
                    <IconButton size="small" color="primary"><ViewIcon /></IconButton>
                    <IconButton size="small" color="secondary"><EditIcon /></IconButton>
                    <IconButton size="small" color="error"><DeleteIcon /></IconButton>
                </Box>
            )
        }
    ];

    const handleSubmit = () => {
        createTournament(formData);
        setOpen(false);
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Tournaments</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setOpen(true)}
                >
                    Create Tournament
                </Button>
            </Box>

            <Paper sx={{ height: 600, width: '100%' }}>
                <DataGrid
                    rows={tournaments}
                    columns={columns}
                    initialState={{
                        pagination: { paginationModel: { pageSize: 10 } },
                    }}
                    pageSizeOptions={[10, 25, 50]}
                    checkboxSelection
                    disableRowSelectionOnClick
                />
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>Create New Tournament</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Tournament Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                select
                                label="State"
                                value={formData.state}
                                onChange={(e) => setFormData({ ...formData, state: e.target.value, district: DISTRICTS[e.target.value][0] })}
                            >
                                {INDIAN_STATES.map((state) => (
                                    <MenuItem key={state} value={state}>{state}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                select
                                label="District"
                                value={formData.district}
                                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                            >
                                {(DISTRICTS[formData.state] || []).map((dist: string) => (
                                    <MenuItem key={dist} value={dist}>{dist}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Village/Town"
                                value={formData.village}
                                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Ground Name"
                                value={formData.groundName}
                                onChange={(e) => setFormData({ ...formData, groundName: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label="Entry Fee (₹)"
                                type="number"
                                value={formData.entryFee}
                                onChange={(e) => setFormData({ ...formData, entryFee: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label="Prize Pool (₹)"
                                type="number"
                                value={formData.prizePool}
                                onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label="Total Spots"
                                type="number"
                                value={formData.totalSpots}
                                onChange={(e) => setFormData({ ...formData, totalSpots: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                select
                                label="Match Type"
                                value={formData.overs}
                                onChange={(e) => setFormData({ ...formData, overs: e.target.value })}
                            >
                                <MenuItem value="5">5 Overs (T5)</MenuItem>
                                <MenuItem value="10">10 Overs (T10)</MenuItem>
                                <MenuItem value="20">20 Overs (T20)</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Start Date"
                                type="datetime-local"
                                InputLabelProps={{ shrink: true }}
                                value={formData.startDate}
                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained">Create</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};
