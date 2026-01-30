import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';

interface SavedTeam {
    id: string;
    name: string;
    captainName: string;
    viceCaptainName: string;
    wkCount: number;
    batCount: number;
    arCount: number;
    bowlCount: number;
    isJoined: boolean;
}

export const JoinContestScreen: React.FC<{
    route: { params: { contestId: string; tournamentId: string } };
    navigation: any;
}> = ({ route, navigation }) => {
    const { contestId, tournamentId } = route.params;
    const { user } = useAuth();

    // Mock Data mimicking fetched saved teams
    const [savedTeams, setSavedTeams] = useState<SavedTeam[]>([
        {
            id: '1',
            name: 'Team 1',
            captainName: 'Rohit Sharma',
            viceCaptainName: 'V. Kohli',
            wkCount: 1,
            batCount: 4,
            arCount: 2,
            bowlCount: 4,
            isJoined: false
        },
        {
            id: '2',
            name: 'Team 2',
            captainName: 'K. Williamson',
            viceCaptainName: 'T. Boult',
            wkCount: 1,
            batCount: 3,
            arCount: 3,
            bowlCount: 4,
            isJoined: false
        }
    ]);

    const handleJoin = (teamId: string) => {
        setSavedTeams(prev => prev.map(t =>
            t.id === teamId ? { ...t, isJoined: true } : t
        ));
        Alert.alert('Success', 'Team joined contest successfully!');
    };

    const handleCreateTeam = () => {
        if (savedTeams.length >= 11) {
            Alert.alert('Limit Reached', 'You can create maximum 11 teams');
            return;
        }
        navigation.navigate('TeamCreate', { tournamentId, contestId, isNew: true });
    };

    return (
        <View style={styles.container}>
            {/* Match Header */}
            <View style={styles.matchHeader}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.matchTitle}>Select Team</Text>
                    <View style={{ width: 24 }} />
                </View>

                <View style={styles.teamsInfo}>
                    <Image source={{ uri: 'https://flagcdn.com/w80/in.png' }} style={styles.teamFlag} />
                    <Text style={styles.vsText}>VS</Text>
                    <Image source={{ uri: 'https://flagcdn.com/w80/nz.png' }} style={styles.teamFlag} />
                </View>
                <View style={styles.timerBadge}>
                    <Text style={styles.timerText}>00:24:15</Text>
                </View>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Choose a team to join this contest</Text>

                {savedTeams.map((team, index) => (
                    <View key={team.id} style={styles.teamCard}>
                        <View style={styles.teamHeader}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                <View style={styles.checkbox}>
                                    {team.isJoined && <Ionicons name="checkmark" size={16} color="white" />}
                                </View>
                                <Text style={styles.teamName}>{team.name}</Text>
                            </View>

                            {!team.isJoined ? (
                                <TouchableOpacity
                                    style={styles.joinBtn}
                                    onPress={() => handleJoin(team.id)}
                                >
                                    <Text style={styles.joinBtnText}>Join</Text>
                                </TouchableOpacity>
                            ) : (
                                <View style={styles.joinedBadge}>
                                    <Text style={styles.joinedBadgeText}>JOINED</Text>
                                </View>
                            )}
                        </View>

                        <View style={styles.captainsRow}>
                            <View style={styles.captainBox}>
                                <View style={styles.cBadge}><Text style={styles.badgeText}>C</Text></View>
                                <Text style={styles.captainName}>{team.captainName}</Text>
                            </View>
                            <View style={styles.captainBox}>
                                <View style={styles.vcBadge}><Text style={styles.badgeText}>VC</Text></View>
                                <Text style={styles.captainName}>{team.viceCaptainName}</Text>
                            </View>
                        </View>

                        <View style={styles.rolesContainer}>
                            <Text style={styles.roleText}>WK ({team.wkCount})</Text>
                            <Text style={styles.roleText}>BAT ({team.batCount})</Text>
                            <Text style={styles.roleText}>AR ({team.arCount})</Text>
                            <Text style={styles.roleText}>BOWL ({team.bowlCount})</Text>
                        </View>

                        <View style={styles.actionsRow}>
                            <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('TeamCreate', { tournamentId, contestId, teamId: team.id })}>
                                <Ionicons name="create-outline" size={18} color={COLORS.textSecondary} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionBtn}>
                                <Ionicons name="eye-outline" size={18} color={COLORS.textSecondary} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionBtn}>
                                <Ionicons name="copy-outline" size={18} color={COLORS.textSecondary} />
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}

                <TouchableOpacity style={styles.createBtn} onPress={handleCreateTeam}>
                    <Ionicons name="add-circle-outline" size={24} color={COLORS.primary} />
                    <Text style={styles.createBtnText}>Create Team {savedTeams.length + 1}</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f2f5' },
    matchHeader: {
        backgroundColor: COLORS.primary,
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20
    },
    headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    matchTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    teamsInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20 },
    teamFlag: { width: 40, height: 26, borderRadius: 4 },
    vsText: { color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', fontSize: 12 },
    timerBadge: {
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
        marginTop: 10
    },
    timerText: { color: '#ffecb3', fontWeight: 'bold', fontSize: 12 },
    content: { padding: 15 },
    sectionTitle: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 15, textAlign: 'center' },
    teamCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5
    },
    teamHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
        paddingBottom: 10
    },
    checkbox: {
        width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: '#ddd',
        justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.primary
    },
    teamName: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
    joinBtn: {
        backgroundColor: COLORS.success,
        paddingHorizontal: 24,
        paddingVertical: 8,
        borderRadius: 4
    },
    joinBtnText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
    joinedBadge: {
        backgroundColor: '#e8f5e9',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 4
    },
    joinedBadgeText: { color: '#2e7d32', fontWeight: 'bold', fontSize: 12 },
    captainsRow: {
        flexDirection: 'row',
        marginBottom: 15
    },
    captainBox: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
    cBadge: { width: 22, height: 22, borderRadius: 11, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
    vcBadge: { width: 22, height: 22, borderRadius: 11, backgroundColor: 'white', borderWidth: 1, borderColor: 'black', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
    badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
    captainName: { fontSize: 14, color: COLORS.dark },
    rolesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#f9f9f9',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10
    },
    roleText: { fontSize: 12, color: COLORS.textSecondary },
    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 5
    },
    actionBtn: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 5
    },
    createBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.primary,
        borderStyle: 'dashed',
        padding: 15,
        borderRadius: 8,
        gap: 10,
        backgroundColor: 'white'
    },
    createBtnText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 }
});
