// src/pages/Scoring.tsx
import React, { useState } from 'react';
import { Box, Typography, Paper, Grid, Button, TextField, Card, CardContent } from '@mui/material';
import { useAdmin } from '../context/AdminContext';

export const Scoring: React.FC = () => {
    const { liveMatches, updateMatchScore } = useAdmin();
    const [selectedMatch, setSelectedMatch] = useState<string>('');
    const [runs, setRuns] = useState('');
    const [wickets, setWickets] = useState('');
    const [over, setOver] = useState('');

    const handleUpdateScore = async () => {
        if (selectedMatch) {
            await updateMatchScore(selectedMatch, {
                runs: parseInt(runs),
                wickets: parseInt(wickets),
                overs: over
            });
            setRuns('');
            setWickets('');
        }
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>Live Scoring Panel</Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>Select Match</Typography>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                            {liveMatches.map((match) => (
                                <Button
                                    key={match.id}
                                    variant={selectedMatch === match.id ? "contained" : "outlined"}
                                    onClick={() => setSelectedMatch(match.id)}
                                >
                                    {match.name}
                                </Button>
                            ))}
                        </Box>

                        {selectedMatch && (
                            <Grid container spacing={2}>
                                <Grid item xs={4}>
                                    <TextField
                                        fullWidth
                                        label="Runs"
                                        type="number"
                                        value={runs}
                                        onChange={(e) => setRuns(e.target.value)}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <TextField
                                        fullWidth
                                        label="Wickets"
                                        type="number"
                                        value={wickets}
                                        onChange={(e) => setWickets(e.target.value)}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <TextField
                                        fullWidth
                                        label="Over"
                                        value={over}
                                        onChange={(e) => setOver(e.target.value)}
                                        placeholder="e.g., 12.4"
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Box sx={{ display: 'flex', gap: 2 }}>
                                        <Button variant="contained" color="primary" onClick={handleUpdateScore}>
                                            Update Score
                                        </Button>
                                        <Button variant="outlined" color="error">
                                            Wicket
                                        </Button>
                                        <Button variant="outlined" color="warning">
                                            Wide
                                        </Button>
                                        <Button variant="outlined" color="success">
                                            Six
                                        </Button>
                                    </Box>
                                </Grid>
                            </Grid>
                        )}
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>Quick Actions</Typography>
                            <Button fullWidth variant="outlined" sx={{ mb: 1 }}>Start Match</Button>
                            <Button fullWidth variant="outlined" sx={{ mb: 1 }}>End Innings</Button>
                            <Button fullWidth variant="outlined" sx={{ mb: 1 }}>Declare Winner</Button>
                            <Button fullWidth variant="outlined" color="error">Abandon Match</Button>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};
