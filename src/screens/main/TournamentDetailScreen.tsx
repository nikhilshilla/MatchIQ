import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { Button, Divider, List } from 'react-native-paper';
import { Tournament, Contest } from '../../types';
import { MockDatabase } from '../../data/Database';
import { GradientButton } from '../../components/ui/GradientButton';
import { COLORS } from '../../utils/constants';
import { showMessage } from 'react-native-flash-message';

type Props = {
    route: RouteProp<{ params: { tournamentId: string } }, 'params'>;
    navigation: any;
};

export const TournamentDetailScreen: React.FC<Props> = ({ route, navigation }) => {
    const { tournamentId } = route.params;
    const [tournament, setTournament] = useState<Tournament | null>(null);
    const [contests, setContests] = useState<Contest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            // Simulate API delay
            await new Promise(r => setTimeout(r, 800));

            const tour = MockDatabase.getTournament(tournamentId);
            if (!tour) throw new Error('Tournament not found');

            const contestList = MockDatabase.getContestsByTournament(tournamentId);

            setTournament(tour);
            setContests(contestList);
        } catch (error) {
            showMessage({
                message: 'Error loading tournament',
                description: error instanceof Error ? error.message : 'Unknown error',
                type: 'danger',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleJoinContest = (contest: Contest) => {
        if (contest.currentEntries >= contest.maxEntries) {
            showMessage({
                message: 'Contest Full',
                description: 'This contest is already full. Try another one.',
                type: 'warning',
            });
            return;
        }

        // Check if TeamCreate screen exists in navigator, if not just show alert
        // In full implementation this would navigate to TeamCreate
        try {
            navigation.navigate('TeamCreate', {
                tournamentId,
                contestId: contest.id
            });
        } catch (e) {
            showMessage({
                message: 'Screen Not Implemented',
                description: 'Team Creation is not part of this snippet yet.',
                type: 'info',
            });
        }
    };

    if (loading || !tournament) {
        return (
            <View style={styles.center}>
                <Text>Loading tournament details...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{tournament.name}</Text>
                <Text style={styles.subtitle}>
                    {tournament.location.groundName}, {tournament.location.district}
                </Text>
                <Text style={styles.date}>
                    📅 {new Date(tournament.schedule.startDate).toLocaleDateString()} |
                    🏏 {tournament.schedule.overs} Overs
                </Text>
            </View>

            <View style={styles.prizeCard}>
                <Text style={styles.prizeLabel}>Total Prize Pool</Text>
                <Text style={styles.prizeAmount}>₹{tournament.economics.prizePool.toLocaleString()}</Text>
                <Text style={styles.prizeSub}>
                    Entry Fee: ₹{tournament.economics.entryFee} •
                    1st Prize: ₹{tournament.economics.firstPrize.toLocaleString()}
                </Text>
            </View>

            <Text style={styles.sectionTitle}>Available Contests</Text>

            {contests.map(contest => (
                <View key={contest.id} style={styles.contestCard}>
                    <List.Item
                        title={contest.name}
                        description={`${contest.currentEntries}/${contest.maxEntries} joined • ₹${contest.entryFee}`}
                        left={props => <List.Icon {...props} icon="trophy" color={COLORS.primary} />}
                        right={props => (
                            <Button
                                mode="contained"
                                compact
                                onPress={() => handleJoinContest(contest)}
                                disabled={contest.currentEntries >= contest.maxEntries}
                                style={contest.currentEntries >= contest.maxEntries ? {} : styles.joinButton}
                            >
                                {contest.currentEntries >= contest.maxEntries ? 'FULL' : 'JOIN'}
                            </Button>
                        )}
                    />
                    <Divider />
                    <View style={styles.prizeBreakup}>
                        <Text style={styles.breakupTitle}>Prize Breakup:</Text>
                        {contest.prizeBreakup.slice(0, 3).map((prize, idx) => (
                            <Text key={idx} style={styles.breakupItem}>
                                Rank {prize.startRank}{prize.startRank !== prize.endRank ? `-${prize.endRank}` : ''}:
                                ₹{prize.amount.toLocaleString()}
                            </Text>
                        ))}
                        {contest.prizeBreakup.length > 3 && (
                            <Text style={styles.morePrizes}>
                                +{contest.prizeBreakup.length - 3} more prize positions
                            </Text>
                        )}
                    </View>
                </View>
            ))}

            <View style={styles.infoSection}>
                <Text style={styles.infoTitle}>Tournament Rules</Text>
                <Text style={styles.infoText}>• 11 players per team</Text>
                <Text style={styles.infoText}>• 100 credits limit</Text>
                <Text style={styles.infoText}>• Max 7 players from one team</Text>
                <Text style={styles.infoText}>• Captain gets 2x points</Text>
                <Text style={styles.infoText}>• Vice-Captain gets 1.5x points</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        backgroundColor: COLORS.primary,
        padding: 24,
        paddingTop: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 4,
    },
    date: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 8,
    },
    prizeCard: {
        backgroundColor: COLORS.card,
        margin: 16,
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    prizeLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    prizeAmount: {
        fontSize: 36,
        fontWeight: 'bold',
        color: COLORS.success,
    },
    prizeSub: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginHorizontal: 16,
        marginTop: 24,
        marginBottom: 12,
        color: COLORS.dark,
    },
    contestCard: {
        backgroundColor: COLORS.card,
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 2,
    },
    joinButton: {
        backgroundColor: COLORS.success,
    },
    prizeBreakup: {
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    breakupTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
        color: COLORS.dark,
    },
    breakupItem: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginVertical: 2,
    },
    morePrizes: {
        fontSize: 12,
        color: COLORS.primary,
        marginTop: 4,
        fontStyle: 'italic',
    },
    infoSection: {
        backgroundColor: COLORS.card,
        margin: 16,
        padding: 20,
        borderRadius: 12,
        marginBottom: 40,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        color: COLORS.dark,
    },
    infoText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginVertical: 4,
    },
});
