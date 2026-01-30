// src/pages/Users.tsx
import React from 'react';
import { Box, Typography, Paper, Avatar, Chip } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useAdmin } from '../context/AdminContext';

export const Users: React.FC = () => {
    const { users } = useAdmin();

    const columns: GridColDef[] = [
        {
            field: 'name', headerName: 'User', width: 250,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar>{params.value ? params.value[0] : 'U'}</Avatar>
                    <Box>
                        <Typography fontWeight="medium">{params.value}</Typography>
                        <Typography variant="caption" color="textSecondary">{params.row.phone}</Typography>
                    </Box>
                </Box>
            )
        },
        {
            field: 'wallet', headerName: 'Balance', width: 150,
            valueGetter: (params) => `₹${params.row.wallet?.total || 0}`
        },
        {
            field: 'role', headerName: 'Role', width: 120,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color={params.value === 'admin' ? 'error' : params.value === 'scorer' ? 'warning' : 'default'}
                    size="small"
                />
            )
        },
        {
            field: 'createdAt', headerName: 'Joined', width: 180,
            valueGetter: (params) => params.row.createdAt ? new Date(params.row.createdAt).toLocaleDateString() : 'N/A'
        }
    ];

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>Users</Typography>
            <Paper sx={{ height: 600 }}>
                <DataGrid
                    rows={users}
                    columns={columns}
                    initialState={{
                        pagination: { paginationModel: { pageSize: 10 } },
                    }}
                    pageSizeOptions={[10, 25, 50]}
                />
            </Paper>
        </Box>
    );
};
