import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/constants';

interface Contest {
    id: string;
    prizePool: string;
    entryFee: string;
    spots: number;
    spotsLeft: number;
    firstPrize: string;
    winners: number;
}

export const ContestLobbyScreen: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
    const { tournamentId } = route.params;

    const contests: Contest[] = [
        { id: 'c1', prizePool: '₹10 Crores', entryFee: '₹49', spots: 2700000, spotsLeft: 124300, firstPrize: '₹40 Lakhs', winners: 60 },
        { id: 'c2', prizePool: '₹25 Lakhs', entryFee: '₹35', spots: 10000, spotsLeft: 4500, firstPrize: '₹2 Lakhs', winners: 50 },
        { id: 'c3', prizePool: '₹1 Lakh', entryFee: '₹125', spots: 1000, spotsLeft: 200, firstPrize: '₹20000', winners: 45 },
    ];

    const renderContest = ({ item }: { item: Contest }) => (
        <View style={styles.contestCard}>
            <View style={styles.cardHeader}>
                <Text style={styles.prizePool}>Prize Pool</Text>
                <Text style={styles.entryLabel}>Entry</Text>
            </View>
            <View style={styles.cardMain}>
                <Text style={styles.prizeAmount}>{item.prizePool}</Text>
                <TouchableOpacity
                    style={styles.entryBtn}
                    onPress={() => navigation.navigate('JoinContest', { contestId: item.id, tournamentId })}
                >
                    <Text style={styles.entryText}>{item.entryFee}</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${((item.spots - item.spotsLeft) / item.spots) * 100}%` }]} />
            </View>
            <View style={styles.statRow}>
                <Text style={styles.statText}>{item.spotsLeft} spots left</Text>
                <Text style={styles.statText}>{item.spots} spots</Text>
            </View>
            <View style={styles.footer}>
                <View style={styles.badge}>
                    <Ionicons name="trophy-outline" size={14} color={COLORS.primary} />
                    <Text style={styles.badgeText}>{item.firstPrize}</Text>
                </View>
                <View style={styles.badge}>
                    <Ionicons name="ribbon-outline" size={14} color={COLORS.primary} />
                    <Text style={styles.badgeText}>{item.winners}% Winners</Text>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Contests</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.filterBar}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <Text style={styles.filterItem}>All Contests</Text>
                    <Text style={[styles.filterItem, { color: '#999' }]}>Mega</Text>
                    <Text style={[styles.filterItem, { color: '#999' }]}>H2H</Text>
                    <Text style={[styles.filterItem, { color: '#999' }]}>Winner Takes All</Text>
                </ScrollView>
            </View>

            <FlatList
                data={contests}
                keyExtractor={item => item.id}
                renderItem={renderContest}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

import { ScrollView } from 'react-native';

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f5ff' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.primary,
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20
    },
    headerTitle: { fontSize: 18, color: 'white', fontWeight: 'bold' },
    filterBar: {
        backgroundColor: 'white',
        paddingVertical: 12,
        paddingHorizontal: 15,
        elevation: 2
    },
    filterItem: { marginRight: 20, fontWeight: 'bold', fontSize: 14 },
    list: { padding: 15 },
    contestCard: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        elevation: 2
    },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    prizePool: { fontSize: 12, color: '#999' },
    entryLabel: { fontSize: 12, color: '#999', textAlign: 'right' },
    cardMain: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    prizeAmount: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
    entryBtn: { backgroundColor: COLORS.success, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 4 },
    entryText: { color: 'white', fontWeight: 'bold' },
    progressBar: { height: 3, backgroundColor: '#eee', borderRadius: 2, marginBottom: 5 },
    progressFill: { height: '100%', backgroundColor: COLORS.warning, borderRadius: 2 },
    statRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    statText: { fontSize: 11, color: COLORS.warning },
    footer: { flexDirection: 'row', gap: 15, borderTopWidth: 1, borderTopColor: '#f5f5f5', paddingTop: 10 },
    badge: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    badgeText: { fontSize: 12, color: '#666' },
});
