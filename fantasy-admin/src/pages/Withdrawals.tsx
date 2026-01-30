// src/pages/Withdrawals.tsx
import React from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow, Button, Chip } from '@mui/material';
import { useAdmin } from '../context/AdminContext';

export const Withdrawals: React.FC = () => {
    const { withdrawals, processWithdrawal } = useAdmin();

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>Withdrawal Requests</Typography>

            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>User</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Method</TableCell>
                            <TableCell>Details</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {withdrawals.map((wd) => (
                            <TableRow key={wd.id}>
                                <TableCell>{wd.userName}</TableCell>
                                <TableCell><Typography fontWeight="bold" color="primary">₹{wd.amount}</Typography></TableCell>
                                <TableCell>
                                    <Chip label={wd.method} color={wd.method === 'UPI' ? 'primary' : 'secondary'} size="small" />
                                </TableCell>
                                <TableCell>{wd.upiId || 'Bank Transfer'}</TableCell>
                                <TableCell>
                                    <Button
                                        variant="contained"
                                        color="success"
                                        size="small"
                                        onClick={() => processWithdrawal(wd.id, 'COMPLETED')}
                                        sx={{ mr: 1 }}
                                    >
                                        Pay
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        onClick={() => processWithdrawal(wd.id, 'REJECTED')}
                                    >
                                        Reject
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );
};
