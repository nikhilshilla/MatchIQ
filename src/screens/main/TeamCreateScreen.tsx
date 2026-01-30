import React, { useState, useEffect, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Dimensions,
    Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { Player, PlayerRole, Contest } from '../../types';
import { MockDatabase } from '../../data/Database';
import { useAuth } from '../../context/AuthContext';
import { FantasyEngine } from '../../logic/FantasyEngine';
import { COLORS } from '../../utils/constants';
import { showMessage } from 'react-native-flash-message';
import { RoleCounter } from '../../components/team/RoleCounter';
import { TeamStatsBar } from '../../components/team/TeamStatsBar';

// Local Assets
const PITCH_IMG = require('../../../assets/images/pitch.png');

const { width } = Dimensions.get('window');

type Props = {
    route: RouteProp<{ params: { tournamentId: string; contestId: string, isNew?: boolean } }, 'params'>;
    navigation: any;
};

export const TeamCreateScreen: React.FC<Props> = ({ route, navigation }) => {
    const { tournamentId } = route.params;

    const [players, setPlayers] = useState<Player[]>([]);
    const [teams, setTeams] = useState<any[]>([]);
    const [selectedPlayers, setSelectedPlayers] = useState<Map<string, Player>>(new Map());
    const [activeFilter, setActiveFilter] = useState<PlayerRole | 'ALL'>(PlayerRole.WK);
    const [showPreview, setShowPreview] = useState(false);
    const [roleErrors, setRoleErrors] = useState<string[]>([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        const tournamentPlayers = MockDatabase.getPlayersByTournament(tournamentId);
        const tournamentTeams = MockDatabase.getTeamsByTournament(tournamentId);
        setPlayers(tournamentPlayers);
        setTeams(tournamentTeams);
    };

    const togglePlayerSelection = (player: Player) => {
        if (selectedPlayers.has(player.id)) {
            const newMap = new Map(selectedPlayers);
            newMap.delete(player.id);
            setSelectedPlayers(newMap);
        } else {
            if (selectedPlayers.size >= 11) {
                showMessage({ message: 'Team full! Remove a player first', type: 'warning' });
                return;
            }

            const currentPlayers = Array.from(selectedPlayers.values());
            const validation = FantasyEngine.validateAddPlayer(currentPlayers, player, players);

            if (!validation.isValid) {
                showMessage({ message: validation.errors[0].message, type: 'danger' });
                return;
            }

            const newMap = new Map(selectedPlayers);
            newMap.set(player.id, player);
            setSelectedPlayers(newMap);
        }
    };

    // Compute Stats
    const selectedList = Array.from(selectedPlayers.values());
    const creditsUsed = selectedList.reduce((sum, p) => sum + p.credits, 0);
    const remainingCredits = 100 - creditsUsed;

    const wkCount = selectedList.filter(p => p.role === 'WK').length;
    const batCount = selectedList.filter(p => p.role === 'BAT').length;
    const arCount = selectedList.filter(p => p.role === 'AR').length;
    const bowlCount = selectedList.filter(p => p.role === 'BOWL').length;

    const team1Id = teams[0]?.id;
    const team1Count = selectedList.filter(p => p.teamId === team1Id).length;
    const team2Count = selectedList.length - team1Count;

    const handleNext = () => {
        const errors = [];
        if (wkCount < 1 || wkCount > 4) errors.push('WK should be 1-4');
        if (batCount < 3 || batCount > 6) errors.push('BAT should be 3-6');
        if (arCount < 1 || arCount > 4) errors.push('AR should be 1-4');
        if (bowlCount < 3 || bowlCount > 6) errors.push('BOW should be 3-6');

        setRoleErrors(errors);

        if (errors.length > 0) {
            showMessage({ message: 'Please fix team composition', type: 'warning' });
            return;
        }

        if (selectedPlayers.size !== 11) {
            showMessage({ message: 'Select 11 players', type: 'warning' });
            return;
        }

        showMessage({ message: 'Team Valid! Saving...', type: 'success' });
        navigation.goBack();
    };

    const filteredPlayers = useMemo(() => {
        let filtered = players;
        if (activeFilter !== 'ALL') {
            filtered = players.filter(p => p.role === activeFilter);
        }
        return filtered.sort((a, b) => b.credits - a.credits);
    }, [players, activeFilter]);


    const renderPlayerCard = ({ item: player }: { item: Player }) => {
        const isSelected = selectedPlayers.has(player.id);
        const team = teams.find(t => t.id === player.teamId);

        return (
            <TouchableOpacity
                style={[styles.playerCard, isSelected && styles.playerCardSelected]}
                onPress={() => togglePlayerSelection(player)}
                activeOpacity={0.8}
            >
                <View style={styles.avatarBox}>
                    <Image source={{ uri: player.image }} style={styles.playerImage} />
                    <View style={styles.teamBadge}><Text style={styles.teamBadgeText}>{team?.shortName}</Text></View>
                </View>

                <View style={styles.playerInfo}>
                    <Text style={styles.playerName}>{player.name}</Text>
                    <Text style={styles.selText}>Sel by 84.32%</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                        <View style={[styles.dot, { backgroundColor: player.isPlaying ? COLORS.success : COLORS.danger }]} />
                        <Text style={styles.playStatus}>{player.isPlaying ? 'Playing' : 'Announced'}</Text>
                    </View>
                </View>

                <View style={{ alignItems: 'center', flex: 1 }}>
                    <Text style={styles.pointsText}>0</Text>
                </View>

                <View style={styles.creditsContainer}>
                    <Text style={styles.credits}>{player.credits}</Text>
                    <Ionicons
                        name={isSelected ? "remove-circle" : "add-circle-outline"}
                        size={28}
                        color={isSelected ? COLORS.danger : COLORS.success}
                    />
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10 }}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={styles.headerTitle}>10m 23s Left</Text>
                    <Text style={styles.subHeader}>Max 7 players from a team</Text>
                </View>
                <TouchableOpacity style={{ padding: 10 }}>
                    <Ionicons name="help-circle-outline" size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Role Counter Component */}
            <RoleCounter
                wk={wkCount}
                bat={batCount}
                ar={arCount}
                bowl={bowlCount}
                errors={roleErrors}
            />

            {/* Role Filters */}
            <View style={styles.filterContainer}>
                {([PlayerRole.WK, PlayerRole.BAT, PlayerRole.AR, PlayerRole.BOWL] as const).map((role) => (
                    <TouchableOpacity
                        key={role}
                        style={[styles.filterBtn, activeFilter === role && styles.filterBtnActive]}
                        onPress={() => setActiveFilter(role)}
                    >
                        <Text style={[styles.filterText, activeFilter === role && styles.filterTextActive]}>
                            {role}
                        </Text>
                        <Text style={styles.roleCount}>
                            ({players.filter(p => p.role === role).length})
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.tableHeader}>
                <Text style={[styles.th, { flex: 2, paddingLeft: 60 }]}>SELECTED BY</Text>
                <Text style={styles.th}>POINTS</Text>
                <Text style={[styles.th, { textAlign: 'right', paddingRight: 40 }]}>CREDITS</Text>
            </View>

            {/* Player List */}
            <FlatList
                data={filteredPlayers}
                keyExtractor={item => item.id}
                renderItem={renderPlayerCard}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* New Stats Bar */}
            <TeamStatsBar
                team1Count={team1Count}
                team2Count={team2Count}
                totalPlayers={selectedPlayers.size}
                creditsLeft={remainingCredits}
                onPreview={() => setShowPreview(true)}
                onNext={handleNext}
                canProceed={selectedPlayers.size === 11}
            />

            {/* Preview Modal */}
            <Modal visible={showPreview} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.previewModal}>
                        <View style={styles.previewHeader}>
                            <Text style={styles.previewTitle}>Team Preview</Text>
                            <TouchableOpacity onPress={() => setShowPreview(false)}>
                                <Ionicons name="close" size={24} color="white" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.pitchContainer}>
                            <Image
                                source={PITCH_IMG}
                                style={styles.pitchImage}
                            />
                            <View style={styles.playersLayer}>
                                {/* WK Row */}
                                <View style={styles.row}>
                                    <Text style={styles.roleLabel}>WICKET-KEEPERS</Text>
                                    <View style={styles.playersRow}>
                                        {selectedList.filter(p => p.role === 'WK').map(p => (
                                            <View key={p.id} style={styles.previewPlayer}>
                                                <Image source={{ uri: p.image }} style={styles.previewAvatar} />
                                                <View style={styles.nameTag}><Text style={styles.nameTagText}>{p.name.split(' ')[0]}</Text></View>
                                                <Text style={styles.ptsText}>{p.credits} Cr</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>

                                {/* BAT Row */}
                                <View style={styles.row}>
                                    <Text style={styles.roleLabel}>BATTERS</Text>
                                    <View style={styles.playersRow}>
                                        {selectedList.filter(p => p.role === 'BAT').map(p => (
                                            <View key={p.id} style={styles.previewPlayer}>
                                                <Image source={{ uri: p.image }} style={styles.previewAvatar} />
                                                <View style={styles.nameTag}><Text style={styles.nameTagText}>{p.name.split(' ')[0]}</Text></View>
                                                <Text style={styles.ptsText}>{p.credits} Cr</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>

                                {/* AR Row */}
                                <View style={styles.row}>
                                    <Text style={styles.roleLabel}>ALL-ROUNDERS</Text>
                                    <View style={styles.playersRow}>
                                        {selectedList.filter(p => p.role === 'AR').map(p => (
                                            <View key={p.id} style={styles.previewPlayer}>
                                                <Image source={{ uri: p.image }} style={styles.previewAvatar} />
                                                <View style={styles.nameTag}><Text style={styles.nameTagText}>{p.name.split(' ')[0]}</Text></View>
                                                <Text style={styles.ptsText}>{p.credits} Cr</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>

                                {/* BOWL Row */}
                                <View style={styles.row}>
                                    <Text style={styles.roleLabel}>BOWLERS</Text>
                                    <View style={styles.playersRow}>
                                        {selectedList.filter(p => p.role === 'BOWL').map(p => (
                                            <View key={p.id} style={styles.previewPlayer}>
                                                <Image source={{ uri: p.image }} style={styles.previewAvatar} />
                                                <View style={styles.nameTag}><Text style={styles.nameTagText}>{p.name.split(' ')[0]}</Text></View>
                                                <Text style={styles.ptsText}>{p.credits} Cr</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>

                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 50,
        paddingBottom: 10,
        backgroundColor: 'black'
    },
    headerTitle: { fontSize: 14, fontWeight: 'bold', color: 'white' },
    subHeader: { color: COLORS.textSecondary, fontSize: 12 },

    filterContainer: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    filterBtn: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
    },
    filterBtnActive: { borderBottomWidth: 3, borderBottomColor: COLORS.primary },
    filterText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
    filterTextActive: { color: COLORS.dark },
    roleCount: { fontSize: 10, color: '#999' },

    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        paddingVertical: 8,
        paddingHorizontal: 15
    },
    th: { flex: 1, fontSize: 10, color: '#999', fontWeight: 'bold' },

    listContent: { paddingBottom: 20 },
    playerCard: {
        flexDirection: 'row',
        backgroundColor: 'white',
        padding: 10,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0'
    },
    playerCardSelected: { backgroundColor: '#fff8e1' },
    avatarBox: { position: 'relative' },
    playerImage: { width: 44, height: 44, borderRadius: 22 },
    teamBadge: {
        position: 'absolute', bottom: 0, left: 0, backgroundColor: 'white',
        paddingHorizontal: 2, borderRadius: 4, borderWidth: 1, borderColor: '#eee'
    },
    teamBadgeText: { fontSize: 8, fontWeight: 'bold' },

    playerInfo: { marginLeft: 12, flex: 2 },
    playerName: { fontSize: 14, fontWeight: 'bold', color: COLORS.dark },
    selText: { color: '#999', fontSize: 10 },
    dot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
    playStatus: { color: COLORS.success, fontSize: 10 },

    pointsText: { flex: 1, textAlign: 'center', fontSize: 14, color: COLORS.dark },
    creditsContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 15 },
    credits: { fontSize: 14, fontWeight: 'bold', color: COLORS.dark },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'black',
    },
    previewModal: {
        flex: 1,
        backgroundColor: '#1a1a1a',
    },
    previewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        marginTop: 30
    },
    previewTitle: { fontSize: 18, fontWeight: 'bold', color: 'white' },
    pitchContainer: {
        flex: 1,
        position: 'relative',
    },
    pitchImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    playersLayer: { ...StyleSheet.absoluteFillObject, justifyContent: 'space-evenly', paddingVertical: 40 },
    row: { alignItems: 'center' },
    roleLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, marginBottom: 5 },
    playersRow: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
    previewPlayer: { alignItems: 'center' },
    previewAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'white' },
    nameTag: { backgroundColor: 'black', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginTop: -8 },
    nameTagText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
    ptsText: { color: 'white', fontSize: 10, marginTop: 2 }
});
