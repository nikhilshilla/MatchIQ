// src/pages/Dashboard.tsx
import React from 'react';
import { Grid, Paper, Typography, Box, LinearProgress } from '@mui/material';
import {
    TrendingUp as RevenueIcon,
    People as UsersIcon,
    EmojiEvents as TournamentIcon,
    PendingActions as PendingIcon
} from '@mui/icons-material';
import { useAdmin } from '../context/AdminContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StatCard: React.FC<{ title: string; value: string; icon: any; trend?: string; color: string }> =
    ({ title, value, icon: Icon, trend, color }) => (
        <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: `${color}20`,
                color: color
            }}>
                <Icon sx={{ fontSize: 40 }} />
            </Box>
            <Box>
                <Typography color="textSecondary" variant="body2">{title}</Typography>
                <Typography variant="h4" fontWeight="bold">{value}</Typography>
                {trend && <Typography variant="caption" color="success.main">↑ {trend}</Typography>}
            </Box>
        </Paper>
    );

export const Dashboard: React.FC = () => {
    const { stats } = useAdmin();

    const chartData = [
        { name: 'Mon', users: 120, revenue: 2400 },
        { name: 'Tue', users: 150, revenue: 3200 },
        { name: 'Wed', users: 180, revenue: 4100 },
        { name: 'Thu', users: 220, revenue: 5600 },
        { name: 'Fri', users: 280, revenue: 7200 },
        { name: 'Sat', users: 350, revenue: 8900 },
        { name: 'Sun', users: 420, revenue: 10500 }
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom fontWeight="bold">Dashboard</Typography>

            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Users"
                        value={stats.totalUsers.toLocaleString()}
                        icon={UsersIcon}
                        trend="12%"
                        color="#1976d2"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Active Tournaments"
                        value={stats.activeTournaments.toString()}
                        icon={TournamentIcon}
                        trend="5%"
                        color="#4caf50"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Pending KYC"
                        value={stats.pendingKyc.toString()}
                        icon={PendingIcon}
                        color="#ff9800"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Revenue (₹)"
                        value={`₹${(stats.totalRevenue / 1000).toFixed(0)}k`}
                        icon={RevenueIcon}
                        trend="23%"
                        color="#9c27b0"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3, height: 400 }}>
                        <Typography variant="h6" gutterBottom>Revenue & User Growth</Typography>
                        <ResponsiveContainer width="100%" height="90%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis yAxisId="left" />
                                <YAxis yAxisId="right" orientation="right" />
                                <Tooltip />
                                <Line yAxisId="left" type="monotone" dataKey="users" stroke="#1976d2" strokeWidth={2} />
                                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#4caf50" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, height: 400 }}>
                        <Typography variant="h6" gutterBottom>Quick Actions</Typography>
                        <Box sx={{ mt: 2 }}>
                            <ActionButton label="Create Tournament" color="primary" />
                            <ActionButton label="Verify KYC (5 pending)" color="warning" />
                            <ActionButton label="Process Withdrawals" color="success" />
                            <ActionButton label="View Live Matches" color="error" />
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            <Grid container spacing={3} mt={1}>
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>Platform Health</Typography>
                        <Box sx={{ mt: 2 }}>
                            <HealthBar label="Server Status" value={100} status="Operational" />
                            <HealthBar label="Database Load" value={45} status="Normal" />
                            <HealthBar label="Storage Usage" value={72} status="Warning" />
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

const ActionButton: React.FC<{ label: string; color: any }> = ({ label, color }) => (
    <Paper
        sx={{
            p: 2,
            mb: 2,
            cursor: 'pointer',
            borderLeft: 4,
            borderColor: `${color}.main`,
            '&:hover': { bgcolor: 'action.hover' }
        }}
        elevation={1}
    >
        <Typography color={`${color}.main`} fontWeight="medium">{label}</Typography>
    </Paper>
);

const HealthBar: React.FC<{ label: string; value: number; status: string }> = ({ label, value, status }) => (
    <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">{label}</Typography>
            <Typography variant="body2" color={value > 80 ? 'error' : 'success'}>{status}</Typography>
        </Box>
        <LinearProgress
            variant="determinate"
            value={value}
            color={value > 80 ? 'error' : value > 60 ? 'warning' : 'success'}
            sx={{ height: 8, borderRadius: 4 }}
        />
    </Box>
);
