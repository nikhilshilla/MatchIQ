// src/pages/Matches.tsx
import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    TextField,
    Grid,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Card,
    CardContent,
    CardActions
} from '@mui/material';
import { Add as AddIcon, SportsCricket as CricketIcon } from '@mui/icons-material';
import { useAdmin } from '../context/AdminContext';

export const Matches: React.FC = () => {
    const { tournaments, createMatch, liveMatches } = useAdmin();
    const [open, setOpen] = useState(false);
    const [selectedTournament, setSelectedTournament] = useState('');
    const [formData, setFormData] = useState({
        team1: '',
        team2: '',
        date: '',
        venue: ''
    });

    const handleCreateMatch = async () => {
        if (!selectedTournament) return;
        await createMatch(selectedTournament, formData);
        setOpen(false);
        setFormData({ team1: '', team2: '', date: '', venue: '' });
    };

    // Filter matches for display - this is rudimentary as context might not load all matches
    // In a real app, you'd query matches by tournament or listen to a matches collection
    const displayMatches = liveMatches; // For now show live matches from context

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Match Management</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setOpen(true)}
                >
                    Add Match
                </Button>
            </Box>

            <Grid container spacing={3}>
                {displayMatches.map((match: any) => (
                    <Grid item xs={12} md={6} lg={4} key={match.id}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <CricketIcon color="primary" sx={{ mr: 1 }} />
                                    <Typography variant="h6">{match.name || `${match.team1} vs ${match.team2}`}</Typography>
                                </Box>
                                <Typography color="textSecondary" gutterBottom>
                                    Status: {match.status}
                                </Typography>
                                {match.tournamentId && (
                                    <Typography variant="body2">
                                        Tournament ID: {match.tournamentId}
                                    </Typography>
                                )}
                            </CardContent>
                            <CardActions>
                                <Button size="small">Edit</Button>
                                <Button size="small" color="error">Delete</Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
                {displayMatches.length === 0 && (
                    <Grid item xs={12}>
                        <Paper sx={{ p: 4, textAlign: 'center' }}>
                            <Typography color="textSecondary">No matches found. Create one to get started.</Typography>
                        </Paper>
                    </Grid>
                )}
            </Grid>

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Schedule New Match</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                select
                                fullWidth
                                label="Select Tournament"
                                value={selectedTournament}
                                onChange={(e) => setSelectedTournament(e.target.value)}
                            >
                                {tournaments.map((t) => (
                                    <MenuItem key={t.id} value={t.id}>{t.name}</MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Team A Name"
                                value={formData.team1}
                                onChange={(e) => setFormData({ ...formData, team1: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Team B Name"
                                value={formData.team2}
                                onChange={(e) => setFormData({ ...formData, team2: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Match Date & Time"
                                type="datetime-local"
                                InputLabelProps={{ shrink: true }}
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Venue/Ground"
                                value={formData.venue}
                                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleCreateMatch} variant="contained" disabled={!selectedTournament}>
                        Schedule Match
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};
