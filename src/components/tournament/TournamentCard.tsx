import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Card, Badge, Chip } from 'react-native-paper';
import { Tournament } from '../../types';
import { COLORS } from '../../utils/constants';

interface Props {
    tournament: Tournament;
    onPress: () => void;
    distance?: number;
}

export const TournamentCard: React.FC<Props> = ({ tournament, onPress, distance }) => {
    const fillPercentage = (tournament.capacity.filledSpots / tournament.capacity.totalSpots) * 100;

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
            <Card style={styles.card}>
                <Image source={{ uri: tournament.image }} style={styles.image} />
                <Card.Content style={styles.content}>
                    <View style={styles.header}>
                        <View style={styles.titleContainer}>
                            <Text style={styles.title} numberOfLines={1}>{tournament.name}</Text>
                            <Text style={styles.location}>
                                📍 {tournament.location.village}, {tournament.location.district}
                            </Text>
                        </View>
                        <Badge style={[styles.badge, fillPercentage > 80 && styles.hotBadge]}>
                            {tournament.status}
                        </Badge>
                    </View>

                    <View style={styles.tags}>
                        {tournament.tags.map(tag => (
                            <Chip key={tag} compact style={styles.chip} textStyle={styles.chipText}>
                                {tag}
                            </Chip>
                        ))}
                        {fillPercentage > 90 && (
                            <Chip compact style={[styles.chip, styles.fillingFast]} textStyle={styles.chipText}>
                                🔥 Filling Fast
                            </Chip>
                        )}
                    </View>

                    <View style={styles.stats}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>₹{tournament.economics.entryFee}</Text>
                            <Text style={styles.statLabel}>Entry</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={[styles.statValue, styles.prize]}>
                                ₹{tournament.economics.prizePool.toLocaleString()}
                            </Text>
                            <Text style={styles.statLabel}>Prize Pool</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{tournament.capacity.totalSpots}</Text>
                            <Text style={styles.statLabel}>Spots</Text>
                        </View>
                        {distance && (
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{distance}km</Text>
                                <Text style={styles.statLabel}>Away</Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.progressContainer}>
                        <View style={styles.progressBar}>
                            <View
                                style={[styles.progressFill, { width: `${fillPercentage}%` }]}
                            />
                        </View>
                        <Text style={styles.progressText}>
                            {tournament.capacity.filledSpots}/{tournament.capacity.totalSpots} joined
                        </Text>
                    </View>

                    {tournament.trendingScore > 70 && (
                        <View style={styles.trendingBanner}>
                            <Text style={styles.trendingText}>
                                ⚡ Trending Score: {tournament.trendingScore}/100
                            </Text>
                        </View>
                    )}
                </Card.Content>
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 4,
        backgroundColor: COLORS.card,
    },
    image: {
        width: '100%',
        height: 120,
    },
    content: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    titleContainer: {
        flex: 1,
        marginRight: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.dark,
        marginBottom: 4,
    },
    location: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    badge: {
        backgroundColor: COLORS.info,
    },
    hotBadge: {
        backgroundColor: COLORS.danger,
    },
    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
        gap: 4,
    },
    chip: {
        backgroundColor: COLORS.light,
        height: 28,
    },
    chipText: {
        fontSize: 11,
    },
    fillingFast: {
        backgroundColor: '#ffebee',
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.dark,
    },
    prize: {
        color: COLORS.success,
    },
    statLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    progressContainer: {
        marginTop: 12,
    },
    progressBar: {
        height: 6,
        backgroundColor: '#e0e0e0',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.success,
        borderRadius: 3,
    },
    progressText: {
        fontSize: 11,
        color: COLORS.textSecondary,
        marginTop: 4,
        textAlign: 'right',
    },
    trendingBanner: {
        marginTop: 12,
        backgroundColor: '#fff3e0',
        padding: 8,
        borderRadius: 8,
        alignItems: 'center',
    },
    trendingText: {
        color: '#e65100',
        fontWeight: 'bold',
        fontSize: 13,
    },
});
