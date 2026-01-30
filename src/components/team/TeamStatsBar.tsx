import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/constants';

export const TeamStatsBar: React.FC<{
    team1Count: number;
    team2Count: number;
    totalPlayers: number;
    creditsLeft: number;
    onPreview: () => void;
    onNext: () => void;
    canProceed: boolean;
}> = ({ team1Count, team2Count, totalPlayers, creditsLeft, onPreview, onNext, canProceed }) => (
    <View style={styles.container}>
        <View style={styles.statsRow}>
            <View style={styles.statItem}>
                <Text style={styles.statLabel}>ENG</Text>
                <Text style={styles.statValue}>{team1Count}</Text>
            </View>
            <View style={styles.statItem}>
                <Text style={styles.statLabel}>NZL</Text>
                <Text style={styles.statValue}>{team2Count}</Text>
            </View>
            <View style={styles.statItem}>
                <Text style={styles.statLabel}>Players</Text>
                <Text style={[styles.statValue, totalPlayers === 11 && styles.complete]}>
                    {totalPlayers}/11
                </Text>
            </View>
            <View style={styles.statItem}>
                <Text style={styles.statLabel}>Credits</Text>
                <Text style={[styles.statValue, creditsLeft < 0 && styles.error]}>
                    {creditsLeft}
                </Text>
            </View>
        </View>

        <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.previewBtn} onPress={onPreview}>
                <Text style={styles.previewText}>Team Preview</Text>
                <Ionicons name="chevron-up" size={16} color={COLORS.primary} />
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.nextBtn, !canProceed && styles.nextBtnDisabled]}
                onPress={onNext}
                disabled={!canProceed}
            >
                <Text style={styles.nextBtnText}>NEXT</Text>
            </TouchableOpacity>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        padding: 10
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10
    },
    statItem: { alignItems: 'center' },
    statLabel: { fontSize: 11, color: COLORS.textSecondary, marginBottom: 2 },
    statValue: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
    complete: { color: COLORS.success },
    error: { color: COLORS.danger },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    previewBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f0f0',
        padding: 12,
        borderRadius: 8,
        gap: 5
    },
    previewText: { color: COLORS.primary, fontWeight: '600' },
    nextBtn: {
        flex: 1,
        backgroundColor: COLORS.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center'
    },
    nextBtnDisabled: { backgroundColor: '#ccc' },
    nextBtnText: { color: 'white', fontWeight: 'bold' }
});
