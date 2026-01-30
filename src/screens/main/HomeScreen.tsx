import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Image,
    RefreshControl
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { MockDatabase } from '../../data/Database';
import { Tournament } from '../../types';
import { COLORS } from '../../utils/constants';

// Local Assets
const BANNER_IMG = require('../../../assets/images/banner.png');

// Countdown Component
const CountdownTimer: React.FC<{ targetDate: Date }> = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            if (distance < 0) {
                setTimeLeft('LIVE');
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (days > 0) {
                setTimeLeft(`${days}d ${hours}h ${minutes}m`);
            } else {
                setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
            }
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [targetDate]);

    return (
        <View style={styles.countdownContainer}>
            <Text style={[styles.countdownText, timeLeft === 'LIVE' && styles.liveText]}>
                {timeLeft === 'LIVE' ? '● LIVE' : timeLeft}
            </Text>
        </View>
    );
};

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<'MY' | 'UPCOMING'>('UPCOMING');
    const [refreshing, setRefreshing] = useState(false);

    // Using real data from Database
    const myMatches = MockDatabase.getUserMatches(user?.id || '');
    const upcomingMatches = MockDatabase.getUpcomingMatches();

    // Flattening data for display if needed, but here we assume Tournament structure fits
    const displayedMatches = activeTab === 'MY' ? myMatches : upcomingMatches;

    const renderMatchCard = ({ item }: { item: Tournament }) => {
        const isMyMatch = activeTab === 'MY';

        return (
            <TouchableOpacity
                style={styles.matchCard}
                onPress={() => navigation.navigate('ContestLobby', { tournamentId: item.id })}
                activeOpacity={0.9}
            >
                <View style={styles.matchHeader}>
                    <View style={styles.formatBadge}>
                        <Text style={styles.formatText}>T20</Text>
                    </View>
                    <CountdownTimer targetDate={new Date(item.schedule.startDate)} />
                </View>

                <View style={styles.teamsRow}>
                    <View style={styles.teamBox}>
                        <Image
                            source={{ uri: `https://flagcdn.com/w80/${item.location.state === 'Rajasthan' ? 'in' : 'nz'}.png` }} // Fallback/Demo logic
                            style={styles.flag}
                        />
                        <Text style={styles.teamCode}>
                            {item.location.state === 'Rajasthan' ? 'IND' : 'NZL'}
                        </Text>
                        <Text style={styles.teamName} numberOfLines={1}>
                            {item.location.state}
                        </Text>
                    </View>

                    <View style={styles.vsCenter}>
                        <Text style={styles.vsText}>VS</Text>
                        {isMyMatch ? (
                            <TouchableOpacity style={styles.joinedTeamsBtn}>
                                <Text style={styles.joinedText}>Joined</Text>
                            </TouchableOpacity>
                        ) : (
                            <Text style={styles.matchTime}>
                                {new Date(item.schedule.startDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                            </Text>
                        )}
                    </View>

                    <View style={styles.teamBox}>
                        <Image
                            source={{ uri: `https://flagcdn.com/w80/${item.location.district === 'Jaipur' ? 'au' : 'gb'}.png` }}
                            style={styles.flag}
                        />
                        <Text style={styles.teamCode}>AUS</Text>
                        <Text style={styles.teamName} numberOfLines={1}>Australia</Text>
                    </View>
                </View>

                {!isMyMatch && (
                    <View style={styles.contestBadge}>
                        <Text style={styles.contestText}>Mega Contest ₹10 Crores</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                            <Ionicons name="notifications-outline" size={16} color={COLORS.textSecondary} />
                            <Text style={{ fontSize: 10, color: COLORS.success }}>LINEUP OUT</Text>
                        </View>
                    </View>
                )}

                {isMyMatch && <View style={styles.separator} />}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            {/* Header with Live Banner */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <View style={styles.logoContainer}>
                        <View style={styles.logoBox}>
                            <Image source={require('../../../assets/images/logo.png')} style={{ width: 30, height: 30 }} resizeMode="contain" />
                        </View>
                        <Text style={styles.brandText}>Match IQ</Text>
                    </View>
                    <View style={styles.headerIcons}>
                        <TouchableOpacity style={styles.iconBtn}>
                            <Ionicons name="notifications-outline" size={24} color="white" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Wallet')}>
                            <Ionicons name="wallet-outline" size={24} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Live Banner Carousel */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bannerScroll}>
                    <TouchableOpacity style={styles.bannerWrapper}>
                        <Image source={BANNER_IMG} style={styles.bannerImage} />
                        <View style={styles.bannerOverlay}>
                            <Text style={styles.bannerTitle}>LIVE MATCH</Text>
                            <Text style={styles.bannerSub}>Join Mega Contest & Win Big!</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>

                {/* Local Tournaments Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Local Tournaments</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('TournamentDetail', { tournamentId: 'all' })}>
                        <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tournamentScroll}>
                    {MockDatabase.getAllTournaments().map((t) => (
                        <TouchableOpacity
                            key={t.id}
                            style={styles.tournamentCard}
                            onPress={() => navigation.navigate('ContestLobby', { tournamentId: t.id })}
                        >
                            <Image
                                source={{ uri: `https://ui-avatars.com/api/?name=${t.name.replace(' ', '+')}&background=random&color=fff` }}
                                style={styles.tourImage}
                            />
                            <View style={styles.tourInfo}>
                                <Text style={styles.tourName} numberOfLines={1}>{t.name}</Text>
                                <Text style={styles.tourLoc}>{t.location.district}, {t.location.state}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Tab Switcher */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'MY' && styles.tabActive]}
                    onPress={() => setActiveTab('MY')}
                >
                    <Text style={[styles.tabText, activeTab === 'MY' && styles.tabTextActive]}>
                        My Matches
                    </Text>
                    {activeTab === 'MY' && <View style={styles.tabIndicator} />}
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'UPCOMING' && styles.tabActive]}
                    onPress={() => setActiveTab('UPCOMING')}
                >
                    <Text style={[styles.tabText, activeTab === 'UPCOMING' && styles.tabTextActive]}>
                        Upcoming
                    </Text>
                    {activeTab === 'UPCOMING' && <View style={styles.tabIndicator} />}
                </TouchableOpacity>
            </View>

            {/* Match List */}
            <FlatList
                data={displayedMatches}
                keyExtractor={item => item.id}
                renderItem={renderMatchCard}
                contentContainerStyle={styles.listContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => setRefreshing(false)} />}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="calendar-outline" size={64} color="#ccc" />
                        <Text style={styles.emptyText}>No matches found</Text>
                        {activeTab === 'MY' && (
                            <TouchableOpacity
                                style={styles.browseBtn}
                                onPress={() => setActiveTab('UPCOMING')}
                            >
                                <Text style={styles.browseText}>Browse Upcoming</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f5ff' },
    header: {
        backgroundColor: COLORS.primary,
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 15
    },
    logoContainer: { flexDirection: 'row', alignItems: 'center' },
    logoBox: {
        width: 40,
        height: 40,
        backgroundColor: 'white',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10
    },
    brandText: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold'
    },
    headerIcons: { flexDirection: 'row', gap: 15 },
    iconBtn: { padding: 5 },
    bannerScroll: { marginTop: 5, paddingHorizontal: 20, marginBottom: 15 },
    bannerWrapper: {
        borderRadius: 15,
        overflow: 'hidden',
        marginRight: 15,
        width: 320,
        height: 140,
        backgroundColor: '#1a237e'
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        opacity: 0.8
    },
    bannerOverlay: {
        position: 'absolute',
        bottom: 15,
        left: 15,
    },
    bannerTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
    bannerSub: { color: '#e0e0e0', marginTop: 5, fontSize: 12 },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 10
    },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
    seeAllText: { color: COLORS.primary, fontWeight: '600' },

    tournamentScroll: { paddingHorizontal: 20, marginBottom: 20 },
    tournamentCard: {
        width: 140,
        backgroundColor: 'white',
        borderRadius: 12,
        marginRight: 15,
        padding: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    tourImage: { width: '100%', height: 80, borderRadius: 8, marginBottom: 8, backgroundColor: '#eee' },
    tourInfo: {},
    tourName: { fontSize: 12, fontWeight: 'bold', color: COLORS.dark },
    tourLoc: { fontSize: 10, color: COLORS.textSecondary },

    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'white',
        marginHorizontal: 20,
        marginTop: -20,
        borderRadius: 12,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 15,
        alignItems: 'center',
        position: 'relative'
    },
    tabActive: {},
    tabText: {
        color: COLORS.textSecondary,
        fontWeight: '600',
        fontSize: 15
    },
    tabTextActive: { color: COLORS.primary },
    tabIndicator: {
        position: 'absolute',
        bottom: 0,
        width: '50%',
        height: 3,
        backgroundColor: COLORS.primary,
        borderRadius: 2
    },
    listContent: { padding: 15, paddingTop: 25 },
    matchCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 15,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    matchHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12
    },
    formatBadge: {
        backgroundColor: '#333',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4
    },
    formatText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
    countdownContainer: {
        backgroundColor: '#fff3e0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4
    },
    countdownText: { color: '#e65100', fontWeight: 'bold', fontSize: 12 },
    liveText: { color: '#d32f2f' },
    teamsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    teamBox: { alignItems: 'center', flex: 1 },
    flag: { width: 48, height: 32, borderRadius: 4, marginBottom: 5 },
    teamCode: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
    teamName: { fontSize: 12, color: COLORS.textSecondary, textAlign: 'center' },
    vsCenter: { alignItems: 'center', paddingHorizontal: 10 },
    vsText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: 'bold',
        marginBottom: 5
    },
    joinedTeamsBtn: {
        backgroundColor: '#e8f5e9',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12
    },
    joinedText: { color: '#2e7d32', fontSize: 10, fontWeight: '600' },
    matchTime: { fontSize: 12, color: COLORS.textSecondary },
    contestBadge: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        alignItems: 'center'
    },
    contestText: { color: COLORS.textSecondary, fontSize: 12 },
    separator: { height: 1, backgroundColor: '#f0f0f0', marginTop: 12 },
    emptyState: { alignItems: 'center', marginTop: 100 },
    emptyText: { fontSize: 16, color: COLORS.textSecondary, marginTop: 16 },
    browseBtn: {
        marginTop: 20,
        backgroundColor: COLORS.primary,
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25
    },
    browseText: { color: 'white', fontWeight: 'bold' }
});
