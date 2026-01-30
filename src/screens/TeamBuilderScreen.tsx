import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { FantasyTeamEngine } from '../logic/TeamValidator';
import { MockDatabase } from '../data/MockDatabase';
import { Player, FantasyTeam } from '../types';
import { useAuth } from '../context/AuthContext';
import { useNavigation, useRoute } from '@react-navigation/native';

export const TeamBuilderScreen: React.FC = () => {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const { tournamentId } = route.params;
    const { state } = useAuth();

    const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
    const [captainId, setCaptainId] = useState<string>('');
    const [viceCaptainId, setViceCaptainId] = useState<string>('');

    const players = MockDatabase.getPlayersByTournament(tournamentId);
    // const teams = MockDatabase.getTeamsByTournament(tournamentId); // Unused for now

    const validation = useMemo(() => {
        const selectedData = selectedPlayers.map(id => players.find(p => p.id === id)!);
        return FantasyTeamEngine.validateTeam(
            selectedData.map(p => ({
                playerId: p.id,
                role: p.role,
                teamId: p.teamId,
                credits: p.credits
            })),
            captainId,
            viceCaptainId
        );
    }, [selectedPlayers, captainId, viceCaptainId, players]);

    const togglePlayer = (playerId: string) => {
        if (selectedPlayers.includes(playerId)) {
            setSelectedPlayers(prev => prev.filter(id => id !== playerId));
            if (captainId === playerId) setCaptainId('');
            if (viceCaptainId === playerId) setViceCaptainId('');
        } else {
            if (selectedPlayers.length >= 11) {
                Alert.alert('Team Full', 'You can only select 11 players');
                return;
            }
            setSelectedPlayers(prev => [...prev, playerId]);
        }
    };

    const saveTeam = () => {
        if (!validation.valid) {
            Alert.alert('Invalid Team', validation.errors[0]);
            return;
        }

        if (state.status !== 'AUTHENTICATED') return;

        const fantasyTeam: FantasyTeam = {
            id: Math.random().toString(36).substring(7),
            userId: state.user.id,
            tournamentId,
            contestId: 'c1', // Hardcoded for demo
            players: selectedPlayers.map(pid => ({
                playerId: pid,
                isCaptain: pid === captainId,
                isViceCaptain: pid === viceCaptainId,
                points: 0
            })),
            totalCreditsUsed: validation.metadata.creditsUsed,
            createdAt: new Date().toISOString()
        };

        MockDatabase.saveFantasyTeam(fantasyTeam);
        Alert.alert('Success', 'Team Saved Successfully! Joining Contest...', [
            { text: 'OK', onPress: () => navigation.navigate('LiveMatch', { matchId: tournamentId }) } // simplified flow
        ]);
    };

    const renderPlayer = ({ item }: { item: Player }) => {
        const isSelected = selectedPlayers.includes(item.id);
        return (
            <TouchableOpacity style={[styles.playerRow, isSelected && styles.selectedRow]} onPress={() => togglePlayer(item.id)}>
                <View>
                    <Text style={styles.pName}>{item.name} ({item.role})</Text>
                    <Text style={styles.pTeam}>{item.teamId} • {item.credits} Cr</Text>
                </View>
                {isSelected && (
                    <View style={styles.cwcBox}>
                        <TouchableOpacity onPress={() => setCaptainId(item.id)} style={[styles.roleBtn, captainId === item.id && styles.roleBtnActive]}><Text>C</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => setViceCaptainId(item.id)} style={[styles.roleBtn, viceCaptainId === item.id && styles.roleBtnActive]}><Text>VC</Text></TouchableOpacity>
                    </View>
                )}
            </TouchableOpacity>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.statsHeader}>
                <Text>Credits: {validation.metadata.creditsUsed}/100</Text>
                <Text>Players: {selectedPlayers.length}/11</Text>
            </View>

            <FlatList
                data={players}
                keyExtractor={p => p.id}
                renderItem={renderPlayer}
            />

            <TouchableOpacity
                style={[styles.saveBtn, !validation.valid && styles.disabledBtn]}
                onPress={saveTeam}
                disabled={!validation.valid}
            >
                <Text style={styles.saveBtnText}>Save Team & Join Contest</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    statsHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: '#f0f0f0' },
    playerRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
    selectedRow: { backgroundColor: '#e3f2fd' },
    pName: { fontWeight: 'bold' },
    pTeam: { color: 'gray', fontSize: 12 },
    cwcBox: { flexDirection: 'row', gap: 8 },
    roleBtn: { width: 30, height: 30, borderRadius: 15, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
    roleBtnActive: { backgroundColor: 'orange', borderColor: 'orange' },
    saveBtn: { margin: 16, padding: 16, backgroundColor: '#2e7d32', borderRadius: 8, alignItems: 'center' },
    disabledBtn: { backgroundColor: '#ccc' },
    saveBtnText: { color: 'white', fontWeight: 'bold' }
});
