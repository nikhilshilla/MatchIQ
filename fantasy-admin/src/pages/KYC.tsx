// src/pages/KYC.tsx
import React from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow, Button, Chip } from '@mui/material';
import { useAdmin } from '../context/AdminContext';
import { toast } from 'react-toastify';

export const KYC: React.FC = () => {
    const { kycRequests, approveKyc } = useAdmin();

    const handleApprove = async (userId: string) => {
        await approveKyc(userId);
        toast.success('KYC Approved successfully');
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>KYC Verification</Typography>

            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>User</TableCell>
                            <TableCell>PAN Number</TableCell>
                            <TableCell>Aadhaar</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {kycRequests.map((kyc) => (
                            <TableRow key={kyc.userId}>
                                <TableCell>
                                    <Typography fontWeight="medium">{kyc.name}</Typography>
                                </TableCell>
                                <TableCell>{kyc.panNumber}</TableCell>
                                <TableCell>****{kyc.aadhaarNumber?.slice(-4)}</TableCell>
                                <TableCell>
                                    <Chip label={kyc.status} color="warning" size="small" />
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="contained"
                                        color="success"
                                        size="small"
                                        onClick={() => handleApprove(kyc.userId)}
                                        sx={{ mr: 1 }}
                                    >
                                        Approve
                                    </Button>
                                    <Button variant="outlined" color="error" size="small">Reject</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );
};
