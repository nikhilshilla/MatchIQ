import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';

// Local Assets
const AVATAR_IMG = require('../../../assets/images/avatar.png');

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { user, logout } = useAuth();

    const stats = {
        contests: 6,
        matches: 4,
        wins: 2,
        totalEarnings: 8241
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header Background */}
            <View style={styles.headerBG} />

            {/* Profile Card */}
            <View style={styles.profileCard}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={AVATAR_IMG}
                        style={styles.avatar}
                    />
                    <TouchableOpacity style={styles.editBtn}>
                        <Ionicons name="camera" size={16} color="white" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.userName}>{user?.name || 'Dream User'}</Text>
                <Text style={styles.userEmail}>{user?.phone || '+91 9876543210'}</Text>
            </View>

            {/* Playing History */}
            <View style={styles.historyCard}>
                <Text style={styles.sectionTitle}>PLAYING HISTORY</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Ionicons name="trophy" size={32} color="#FFD700" />
                        <Text style={styles.statNumber}>{stats.contests}</Text>
                        <Text style={styles.statLabel}>Contests</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statBox}>
                        <Ionicons name="american-football" size={32} color="#FF6B6B" />
                        <Text style={styles.statNumber}>{stats.matches}</Text>
                        <Text style={styles.statLabel}>Match</Text>
                    </View>
                </View>
            </View>

            {/* Ranking Section */}
            <TouchableOpacity style={styles.menuCard}>
                <View style={styles.menuIconBox}>
                    <Ionicons name="podium" size={24} color={COLORS.primary} />
                </View>
                <View style={styles.menuContent}>
                    <Text style={styles.menuTitle}>Ranking</Text>
                    <Text style={styles.menuSub}>View your global ranking. Join Contest see your rank</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>

            {/* Friends Section */}
            <View style={styles.friendsCard}>
                <View style={styles.friendsHeader}>
                    <Ionicons name="people" size={40} color={COLORS.primary} />
                    <View style={styles.friendsText}>
                        <Text style={styles.friendsTitle}>Friends</Text>
                        <Text style={styles.friendsSub}>No Friend Invite yet.</Text>
                        <Text style={styles.friendsSub}>The more friends you invite.</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.inviteBtn}>
                    <Text style={styles.inviteBtnText}>Invite Friends</Text>
                </TouchableOpacity>
            </View>

            {/* Wallet Section */}
            <TouchableOpacity
                style={styles.walletCard}
                onPress={() => navigation.navigate('Wallet')}
            >
                <View style={styles.walletHeader}>
                    <Text style={styles.walletTitle}>Wallet</Text>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.walletBalances}>
                    <View style={styles.balanceItem}>
                        <Text style={styles.balanceValue}>₹{user?.wallet?.deposit || 0}</Text>
                        <Text style={styles.balanceLabel}>Deposited</Text>
                    </View>
                    <View style={styles.balanceItem}>
                        <Text style={[styles.balanceValue, { color: COLORS.success }]}>₹{user?.wallet?.winnings || 241}</Text>
                        <Text style={styles.balanceLabel}>Winnings</Text>
                    </View>
                    <View style={styles.balanceItem}>
                        <Text style={styles.balanceValue}>₹{user?.wallet?.bonus || 49}</Text>
                        <Text style={styles.balanceLabel}>Bonus</Text>
                    </View>
                </View>
                <View style={styles.walletActions}>
                    <TouchableOpacity style={[styles.walletBtn, styles.addBtn]}>
                        <Text style={styles.addBalanceText}>Add Cash</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.walletBtn, styles.withdrawBtn]}>
                        <Text style={styles.withdrawText}>Withdraw</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>

            {/* Menu Items */}
            <View style={styles.menuList}>
                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuItemText}>Personal Details</Text>
                    <Ionicons name="chevron-forward" size={20} color="#ccc" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuItemText}>KYC Verification</Text>
                    <Ionicons name="chevron-forward" size={20} color="#ccc" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuItemText}>Settings</Text>
                    <Ionicons name="chevron-forward" size={20} color="#ccc" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={logout}>
                    <Text style={[styles.menuItemText, styles.logoutText]}>Logout</Text>
                    <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f5ff' },
    headerBG: {
        height: 150,
        backgroundColor: COLORS.primary,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30
    },
    profileCard: {
        marginTop: -50,
        marginHorizontal: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        elevation: 4
    },
    avatarContainer: { position: 'relative', marginBottom: 10 },
    avatar: { width: 100, height: 100, borderRadius: 50 },
    editBtn: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: COLORS.primary,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'white'
    },
    userName: { fontSize: 20, fontWeight: 'bold', color: COLORS.dark },
    userEmail: { fontSize: 14, color: COLORS.textSecondary, marginTop: 5 },

    historyCard: {
        margin: 20,
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        padding: 20
    },
    sectionTitle: {
        color: 'white',
        textAlign: 'center',
        marginBottom: 15,
        fontWeight: '600',
        letterSpacing: 1
    },
    statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
    statBox: { alignItems: 'center', flex: 1 },
    statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
    statNumber: { fontSize: 24, fontWeight: 'bold', color: 'white', marginTop: 5 },
    statLabel: { color: 'rgba(255,255,255,0.8)', marginTop: 3, fontSize: 12 },

    menuCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        marginHorizontal: 20,
        marginBottom: 15,
        padding: 15,
        borderRadius: 12,
        elevation: 2
    },
    menuIconBox: {
        width: 50,
        height: 50,
        backgroundColor: '#f0f0f0',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15
    },
    menuContent: { flex: 1 },
    menuTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
    menuSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },

    friendsCard: {
        backgroundColor: 'white',
        marginHorizontal: 20,
        marginBottom: 15,
        padding: 20,
        borderRadius: 12,
        elevation: 2
    },
    friendsHeader: { flexDirection: 'row', marginBottom: 15 },
    friendsText: { marginLeft: 15, flex: 1 },
    friendsTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
    friendsSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
    inviteBtn: {
        borderWidth: 1,
        borderColor: COLORS.primary,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        alignSelf: 'flex-start'
    },
    inviteBtnText: { color: COLORS.primary, fontWeight: '600' },

    walletCard: {
        backgroundColor: 'white',
        marginHorizontal: 20,
        marginBottom: 15,
        padding: 20,
        borderRadius: 12,
        elevation: 2
    },
    walletHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },
    walletTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
    walletBalances: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 15
    },
    balanceItem: { alignItems: 'center' },
    balanceValue: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
    balanceLabel: { fontSize: 12, color: COLORS.textSecondary, marginTop: 3 },
    walletActions: {
        flexDirection: 'row',
        gap: 15,
        marginTop: 10
    },
    walletBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center'
    },
    addBtn: { backgroundColor: COLORS.success },
    withdrawBtn: { backgroundColor: 'white', borderWidth: 1, borderColor: '#ddd' },
    addBalanceText: { color: 'white', fontWeight: 'bold' },
    withdrawText: { color: COLORS.textSecondary, fontWeight: 'bold' },

    menuList: {
        backgroundColor: 'white',
        marginHorizontal: 20,
        marginBottom: 30,
        borderRadius: 12,
        overflow: 'hidden'
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0'
    },
    menuItemText: { fontSize: 16, color: COLORS.dark, fontWeight: '500' },
    logoutItem: { borderBottomWidth: 0 },
    logoutText: { color: COLORS.danger }
});
