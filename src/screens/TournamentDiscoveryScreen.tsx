import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { Tournament } from '../types';
import { TournamentDiscoveryEngine } from '../logic/TournamentDiscovery';
import { MockDatabase } from '../data/MockDatabase';
import { useNavigation } from '@react-navigation/native';

// Simplified internal components for the demo
const LocationFilter = ({ value, onChange }: any) => (
    <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>State:</Text>
        <TextInput
            style={styles.input}
            value={value.state}
            onChangeText={(t) => onChange({ ...value, state: t })}
        />
    </View>
);

const TournamentCard = ({ tournament, trendingScore, onPress }: { tournament: Tournament, trendingScore: number, onPress: () => void }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
        <View style={styles.header}>
            <Text style={styles.title}>{tournament.name}</Text>
            <Text style={styles.badge}>{tournament.status}</Text>
        </View>
        <Text style={styles.subtitle}>{tournament.location.village}, {tournament.location.district}</Text>
        <View style={styles.row}>
            <Text>Entry: ₹{tournament.economics.entryFee}</Text>
            <Text>Prize: ₹{tournament.economics.prizePool}</Text>
        </View>
        <View style={styles.row}>
            <Text style={styles.trending}>🔥 Verified Trending Score: {trendingScore.toFixed(0)}</Text>
        </View>
    </TouchableOpacity>
);

export const TournamentDiscoveryScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [filters, setFilters] = useState({
        state: 'Rajasthan',
        district: '',
        village: '',
        maxEntryFee: 100
    });

    const tournaments = TournamentDiscoveryEngine.filterTournaments(
        MockDatabase.getTournaments(),
        filters
    );

    return (
        <View style={styles.container}>
            <LocationFilter
                value={filters}
                onChange={setFilters}
            />

            <FlatList
                data={tournaments}
                keyExtractor={t => t.id}
                renderItem={({ item }) => (
                    <TournamentCard
                        tournament={item}
                        trendingScore={TournamentDiscoveryEngine.calculateTrendingScore(item)}
                        onPress={() => navigation.navigate('TeamBuilder', { tournamentId: item.id })}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text>No tournaments found in this area</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
    filterContainer: { marginBottom: 16, padding: 12, backgroundColor: 'white', borderRadius: 8 },
    filterLabel: { fontWeight: 'bold', marginBottom: 4 },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 4 },
    card: { padding: 16, backgroundColor: 'white', marginBottom: 12, borderRadius: 8, elevation: 2 },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    title: { fontSize: 16, fontWeight: 'bold' },
    badge: { fontSize: 12, backgroundColor: '#e1f5fe', padding: 4, borderRadius: 4 },
    subtitle: { color: '#666', marginBottom: 8 },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    trending: { color: '#ef6c00', fontWeight: 'bold', fontSize: 12 },
    empty: { padding: 20, alignItems: 'center' }
});
