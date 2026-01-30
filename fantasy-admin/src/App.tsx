// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AdminProvider } from './context/AdminContext';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Tournaments } from './pages/Tournaments';
import { Matches } from './pages/Matches';
import { Users } from './pages/Users';
import { KYC } from './pages/KYC';
import { Withdrawals } from './pages/Withdrawals';
import { Scoring } from './pages/Scoring';
import { Layout } from './components/Layout';

const theme = createTheme({
    palette: {
        primary: { main: '#1a237e' },
        secondary: { main: '#00bfa5' },
        success: { main: '#4caf50' },
        warning: { main: '#ff9800' },
        error: { main: '#f44336' }
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h4: { fontWeight: 700 },
        h5: { fontWeight: 600 },
        h6: { fontWeight: 600 }
    }
});

function App() {
    const isAuthenticated = localStorage.getItem('admin_token');

    return (
        <ThemeProvider theme={theme}>
            <Router>
                <AdminProvider>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
                            <Route index element={<Dashboard />} />
                            <Route path="tournaments" element={<Tournaments />} />
                            <Route path="matches" element={<Matches />} />
                            <Route path="users" element={<Users />} />
                            <Route path="kyc" element={<KYC />} />
                            <Route path="withdrawals" element={<Withdrawals />} />
                            <Route path="scoring" element={<Scoring />} />
                        </Route>
                    </Routes>
                    <ToastContainer position="top-right" />
                </AdminProvider>
            </Router>
        </ThemeProvider>
    );
}

export default App;
