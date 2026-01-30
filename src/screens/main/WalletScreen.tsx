import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';

export const WalletScreen: React.FC = () => {
    const { user, addMoney } = useAuth();

    const transactions = [
        { id: 1, type: 'bonus', desc: 'Welcome Bonus', amount: 50, date: 'Today' },
        { id: 2, type: 'deposit', desc: 'Added Money', amount: 100, date: 'Today' },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient colors={[COLORS.primary, '#1565C0']} style={styles.header}>
                <Text style={styles.headerTitle}>My Wallet</Text>
                <View style={styles.balanceCard}>
                    <Text style={styles.totalBalance}>₹{user?.wallet?.total?.toFixed(0) || 0}</Text>
                    <Text style={styles.balanceLabel}>Total Balance</Text>
                </View>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Balance Breakdown */}
                <View style={styles.breakdownCard}>
                    <View style={styles.breakdownItem}>
                        <Ionicons name="cash-outline" size={24} color={COLORS.success} />
                        <Text style={styles.breakdownLabel}>Deposits</Text>
                        <Text style={styles.breakdownValue}>₹{user?.wallet?.deposit || 0}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.breakdownItem}>
                        <Ionicons name="gift-outline" size={24} color={COLORS.warning} />
                        <Text style={styles.breakdownLabel}>Bonus</Text>
                        <Text style={styles.breakdownValue}>₹{user?.wallet?.bonus || 0}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.breakdownItem}>
                        <Ionicons name="trophy-outline" size={24} color={COLORS.secondary} />
                        <Text style={styles.breakdownLabel}>Winnings</Text>
                        <Text style={styles.breakdownValue}>₹{user?.wallet?.winnings || 0}</Text>
                    </View>
                </View>

                {/* Quick Add */}
                <Text style={styles.sectionTitle}>Add Money Instantly</Text>
                <View style={styles.amountGrid}>
                    {[100, 500, 1000, 2000].map(amount => (
                        <TouchableOpacity
                            key={amount}
                            style={styles.amountButton}
                            onPress={() => addMoney(amount)}
                        >
                            <Text style={styles.amountText}>₹{amount}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Recent Transactions */}
                <Text style={styles.sectionTitle}>Recent Transactions</Text>
                {transactions.map(tx => (
                    <View key={tx.id} style={styles.txItem}>
                        <View style={[styles.txIcon, { backgroundColor: tx.type === 'bonus' ? '#e8f5e9' : '#e3f2fd' }]}>
                            <Ionicons
                                name={tx.type === 'bonus' ? 'gift' : 'add-circle'}
                                size={20}
                                color={tx.type === 'bonus' ? COLORS.success : COLORS.primary}
                            />
                        </View>
                        <View style={styles.txInfo}>
                            <Text style={styles.txDesc}>{tx.desc}</Text>
                            <Text style={styles.txDate}>{tx.date}</Text>
                        </View>
                        <Text style={[styles.txAmount, { color: COLORS.success }]}>+₹{tx.amount}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 40,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    headerTitle: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    balanceCard: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 20,
        padding: 25,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    totalBalance: {
        color: 'white',
        fontSize: 42,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    content: {
        flex: 1,
        marginTop: -20,
        paddingHorizontal: 20,
    },
    breakdownCard: {
        backgroundColor: 'white',
        borderRadius: 20,
        flexDirection: 'row',
        padding: 20,
        justifyContent: 'space-between',
        marginBottom: 25,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    breakdownItem: { alignItems: 'center', flex: 1 },
    breakdownLabel: {
        color: COLORS.textSecondary,
        fontSize: 12,
        marginTop: 5,
        marginBottom: 3,
    },
    breakdownValue: {
        color: COLORS.dark,
        fontSize: 16,
        fontWeight: 'bold',
    },
    divider: { width: 1, backgroundColor: '#eee' },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.dark,
        marginBottom: 15,
        marginTop: 10,
    },
    amountGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 25,
    },
    amountButton: {
        backgroundColor: 'white',
        borderWidth: 2,
        borderColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 15,
        paddingHorizontal: 25,
        flex: 1,
        minWidth: 80,
        alignItems: 'center',
    },
    amountText: {
        color: COLORS.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    txItem: {
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        elevation: 2,
    },
    txIcon: { padding: 10, borderRadius: 10, marginRight: 15 },
    txInfo: { flex: 1 },
    txDesc: { color: COLORS.dark, fontWeight: '600', fontSize: 15 },
    txDate: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
    txAmount: { fontSize: 16, fontWeight: 'bold' },
});
