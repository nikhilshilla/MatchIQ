import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LiveMatchState } from '../types';
import { BallByBallSimulator } from '../logic/MatchSimulator';
import { MockDatabase } from '../data/MockDatabase';
import { useRoute } from '@react-navigation/native';

export const LiveMatchScreen: React.FC = () => {
    const route = useRoute<any>();
    const { matchId } = route.params; // tournamentId used as matchId for demo

    const [matchState, setMatchState] = useState<LiveMatchState | null>(null);
    const simulatorRef = useRef<BallByBallSimulator | null>(null);

    useEffect(() => {
        // Initialize match
        const initialState: LiveMatchState = {
            tournamentId: matchId,
            currentOver: 0,
            currentBall: 0,
            totalRuns: 0,
            wickets: 0,
            battingTeam: 'team1',
            activeBatsmen: ['p1', 'p3'], // Simplified fixed start
            activeBowler: 'p6',
            innings: [],
            playerStats: {}
        };

        // Initialize player stats
        const players = MockDatabase.getPlayersByTournament(matchId);
        if (!players || players.length === 0) return;

        players.forEach(p => {
            initialState.playerStats[p.id] = {
                runs: 0, balls: 0, fours: 0, sixes: 0,
                wickets: 0, overs: 0, runsConceded: 0
            };
        });

        simulatorRef.current = new BallByBallSimulator(initialState, players);
        setMatchState(initialState);
    }, [matchId]);

    const simulateNextBall = () => {
        if (!simulatorRef.current) return;

        const { ball, stateUpdate } = simulatorRef.current.simulateBall();

        // In a real app we'd update Fantasy Points for all users here

        setMatchState(prev => ({
            ...prev!,
            ...stateUpdate,
            totalRuns: prev!.totalRuns + ball.runs,
            wickets: ball.type === 'WICKET' ? prev!.wickets + 1 : prev!.wickets,
            currentBall: prev!.currentBall === 5 ? 0 : prev!.currentBall + 1,
            currentOver: prev!.currentBall === 5 ? prev!.currentOver + 1 : prev!.currentOver,
            innings: [...prev!.innings, { over: prev!.currentOver, balls: [ball] }] // Simplified history
        }));
    };

    if (!matchState) return <View><Text>Loading...</Text></View>;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.scoreboard}>
                <Text style={styles.score}>{matchState?.totalRuns}/{matchState?.wickets}</Text>
                <Text style={styles.overs}>Overs: {matchState?.currentOver}.{matchState?.currentBall}</Text>
            </View>

            <View style={styles.timeline}>
                <Text style={styles.sectionTitle}>Recent Balls</Text>
                <View style={styles.ballContainer}>
                    {matchState.innings.slice(-1).flatMap(i => i.balls).map((b, i) => (
                        <View key={i} style={styles.ballBadge}>
                            <Text>{b.type === 'WICKET' ? 'W' : b.runs}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <TouchableOpacity
                style={styles.simulateButton}
                onPress={simulateNextBall}
            >
                <Text style={styles.simText}>Simulate Next Ball</Text>
            </TouchableOpacity>

            <View style={styles.stats}>
                <Text style={styles.sectionTitle}>Live Player Stats</Text>
                {Object.entries(matchState.playerStats).map(([pid, stat]) => {
                    if (stat.balls > 0 || stat.overs > 0) {
                        return (
                            <View key={pid} style={styles.statRow}>
                                <Text>Player {pid}</Text>
                                <Text>{stat.runs} ({stat.balls})</Text>
                                <Text>{stat.wickets}-{stat.runsConceded}</Text>
                            </View>
                        )
                    }
                    return null;
                })}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    scoreboard: { padding: 32, alignItems: 'center', backgroundColor: '#1e1e1e' },
    score: { fontSize: 48, fontWeight: 'bold', color: 'white' },
    overs: { color: '#aaa', fontSize: 18 },
    simulateButton: { margin: 16, backgroundColor: '#d84315', padding: 16, borderRadius: 8, alignItems: 'center' },
    simText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
    timeline: { padding: 16 },
    ballContainer: { flexDirection: 'row', gap: 8, marginTop: 8 },
    ballBadge: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center' },
    stats: { padding: 16 },
    sectionTitle: { color: 'white', fontWeight: 'bold', marginBottom: 8 },
    statRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 8, borderBottomWidth: 1, borderBottomColor: '#333' },
});
