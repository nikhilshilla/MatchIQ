// src/context/AdminContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, onSnapshot, query, where, doc, updateDoc, addDoc } from 'firebase/firestore';
import { db, IS_DEMO } from '../config/firebase';
import { toast } from 'react-toastify';

interface AdminContextType {
    stats: {
        totalUsers: number;
        activeTournaments: number;
        pendingKyc: number;
        pendingWithdrawals: number;
        totalRevenue: number;
    };
    tournaments: any[];
    users: any[];
    kycRequests: any[];
    withdrawals: any[];
    liveMatches: any[];
    refetch: () => void;
    updateMatchScore: (matchId: string, score: any) => Promise<void>;
    approveKyc: (userId: string) => Promise<void>;
    processWithdrawal: (id: string, status: string) => Promise<void>;
    createTournament: (data: any) => Promise<void>;
    createMatch: (tournamentId: string, data: any) => Promise<void>;
}

const AdminContext = createContext<AdminContextType | null>(null);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeTournaments: 0,
        pendingKyc: 0,
        pendingWithdrawals: 0,
        totalRevenue: 0
    });
    const [tournaments, setTournaments] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [kycRequests, setKycRequests] = useState<any[]>([]);
    const [withdrawals, setWithdrawals] = useState<any[]>([]);
    const [liveMatches, setLiveMatches] = useState<any[]>([]);

    useEffect(() => {
        if (IS_DEMO) {
            loadMockData();
        } else {
            subscribeToData();
        }
    }, []);

    const loadMockData = () => {
        // Demo data
        setStats({
            totalUsers: 1248,
            activeTournaments: 15,
            pendingKyc: 23,
            pendingWithdrawals: 8,
            totalRevenue: 456000
        });

        setTournaments([
            { id: '1', name: 'Jaipur Premier League', location: { state: 'Rajasthan', district: 'Jaipur', village: 'Sanganer' }, status: 'UPCOMING', filledSpots: 145, totalSpots: 200, economics: { prizePool: 50000 } },
            { id: '2', name: 'Mumbai Cricket Cup', location: { state: 'Maharashtra', district: 'Mumbai', village: 'Andheri' }, status: 'LIVE', filledSpots: 500, totalSpots: 500, economics: { prizePool: 100000 } }
        ]);

        setUsers([
            { id: 'usr_1', name: 'Rahul Sharma', phone: '9876543210', wallet: { total: 2500 }, role: 'user', createdAt: new Date() },
            { id: 'usr_2', name: 'Priya Patel', phone: '9876543211', wallet: { total: 1200 }, role: 'user', createdAt: new Date() }
        ]);

        setKycRequests([
            { userId: 'usr_1', name: 'Rahul Sharma', panNumber: 'ABCDE1234F', aadhaarNumber: '123456789012', status: 'PENDING', submittedAt: new Date() }
        ]);

        setWithdrawals([
            { id: 'wd_1', userId: 'usr_1', userName: 'Rahul Sharma', amount: 500, method: 'UPI', upiId: 'rahul@upi', status: 'PENDING', requestedAt: new Date() }
        ]);

        setLiveMatches([
            { id: 'match_1', name: 'Team A vs Team B' },
            { id: 'match_2', name: 'RR vs CSK' }
        ]);
    };

    const subscribeToData = () => {
        // Real Firebase subscriptions
        const unsubUsers = onSnapshot(collection(db, 'users'), (snap) => {
            setUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            setStats(prev => ({ ...prev, totalUsers: snap.size }));
        });

        const unsubTournaments = onSnapshot(collection(db, 'tournaments'), (snap) => {
            setTournaments(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            setStats(prev => ({ ...prev, activeTournaments: snap.size }));
        });

        // Also subscribe to matches
        const unsubMatches = onSnapshot(collection(db, 'matches'), (snap) => {
            setLiveMatches(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        });

        return () => {
            unsubUsers();
            unsubTournaments();
            unsubMatches();
        };
    };

    const updateMatchScore = async (matchId: string, score: any) => {
        if (IS_DEMO) {
            toast.success('Score updated (Demo)');
            return;
        }
        await updateDoc(doc(db, 'matches', matchId), score);
        toast.success('Live score updated');
    };

    const approveKyc = async (userId: string) => {
        if (IS_DEMO) {
            setKycRequests(prev => prev.filter(k => k.userId !== userId));
            toast.success('KYC Approved');
            return;
        }
        await updateDoc(doc(db, 'users', userId), { kycStatus: 'VERIFIED' });
        toast.success('KYC Approved');
    };

    const processWithdrawal = async (id: string, status: string) => {
        if (IS_DEMO) {
            setWithdrawals(prev => prev.filter(w => w.id !== id));
            toast.success(`Withdrawal ${status.toLowerCase()}`);
            return;
        }
        await updateDoc(doc(db, 'withdrawals', id), { status });
        toast.success(`Withdrawal ${status.toLowerCase()}`);
    };

    const createTournament = async (data: any) => {
        if (IS_DEMO) {
            setTournaments(prev => [...prev, { ...data, id: `tour_${Date.now()}` }]);
            toast.success('Tournament created');
            return;
        }

        try {
            // Clean/Transform data before saving
            const tournamentData = {
                ...data,
                // Ensure specific fields are numbers
                entryFee: Number(data.entryFee),
                economics: {
                    prizePool: Number(data.prizePool)
                },
                totalSpots: Number(data.totalSpots),
                filledSpots: 0,
                status: 'UPCOMING',
                createdAt: new Date(),
                location: {
                    state: data.state,
                    district: data.district,
                    village: data.village || ''
                }
            };

            // Remove flat props that are now nested or unused
            delete tournamentData.prizePool;
            delete tournamentData.village;
            delete tournamentData.state;
            delete tournamentData.district;

            await addDoc(collection(db, 'tournaments'), tournamentData);
            toast.success('Tournament created successfully');
        } catch (error) {
            console.error("Error creating tournament:", error);
            toast.error('Failed to create tournament');
        }
    };

    const createMatch = async (tournamentId: string, data: any) => {
        if (IS_DEMO) {
            setLiveMatches(prev => [...prev, { ...data, id: `match_${Date.now()}` }]);
            toast.success('Match created');
            return;
        }

        try {
            await addDoc(collection(db, 'matches'), {
                ...data,
                tournamentId,
                status: 'SCHEDULED',
                createdAt: new Date(),
                innings: []
            });
            toast.success('Match created successfully');
        } catch (error) {
            console.error("Error creating match:", error);
            toast.error('Failed to create match');
        }
    };

    const refetch = () => {
        if (IS_DEMO) loadMockData();
    };

    return (
        <AdminContext.Provider value={{
            stats, tournaments, users, kycRequests, withdrawals, liveMatches,
            refetch, updateMatchScore, approveKyc, processWithdrawal, createTournament, createMatch
        }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => useContext(AdminContext)!;
