import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserRole } from '../types';
import { MockDatabase } from '../data/Database';
import { showMessage } from 'react-native-flash-message';

interface AuthState {
    user: User | null;
    isLoading: boolean;
    hasSeenOnboarding: boolean;
}

interface AuthContextType extends AuthState {
    login: (phone: string) => Promise<boolean>;
    verifyOTP: (otp: string) => Promise<boolean>;
    completeProfile: (name: string, role: UserRole) => Promise<void>;
    logout: () => Promise<void>;
    addMoney: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        user: null,
        isLoading: true,
        hasSeenOnboarding: false
    });
    const [tempPhone, setTempPhone] = useState<string>('');
    const [isNewUser, setIsNewUser] = useState(false);

    useEffect(() => {
        bootstrapAsync();
    }, []);

    const bootstrapAsync = async () => {
        try {
            const [userJson, onboarding] = await Promise.all([
                AsyncStorage.getItem('user_data'),
                AsyncStorage.getItem('has_seen_onboarding')
            ]);

            if (userJson) {
                const user = JSON.parse(userJson);
                // Restore wallet methods that JSON stripped
                user.wallet = {
                    ...user.wallet,
                    get total() { return this.deposit + this.winnings + this.bonus; },
                    get usable() { return this.deposit + this.winnings + (this.bonus * 0.1); }
                };
                setState(prev => ({ ...prev, user }));
            }

            setState(prev => ({
                ...prev,
                hasSeenOnboarding: onboarding === 'true',
                isLoading: false
            }));
        } catch (e) {
            setState(prev => ({ ...prev, isLoading: false }));
        }
    };

    const login = async (phone: string): Promise<boolean> => {
        try {
            if (!/^\d{10}$/.test(phone)) {
                showMessage({ message: 'Enter valid 10-digit number', type: 'danger' });
                return false;
            }

            // Simulate network
            await new Promise(r => setTimeout(r, 800));

            const existing = MockDatabase.findUserByPhone(phone);
            setTempPhone(phone);
            setIsNewUser(!existing);

            return true; // Proceed to OTP
        } catch (error) {
            showMessage({ message: 'Network error', type: 'danger' });
            return false;
        }
    };

    const verifyOTP = async (otp: string): Promise<boolean> => {
        try {
            if (otp.length !== 6 || otp !== '123456') {
                showMessage({ message: 'Invalid OTP (Use: 123456)', type: 'danger' });
                return false;
            }

            await new Promise(r => setTimeout(r, 1000));

            if (!isNewUser) {
                // Existing user
                const existing = MockDatabase.findUserByPhone(tempPhone)!;
                const userWithWallet = restoreWalletMethods(existing);
                await AsyncStorage.setItem('user_data', JSON.stringify(userWithWallet));
                setState(prev => ({ ...prev, user: userWithWallet }));
                showMessage({ message: `Welcome back, ${existing.name}!`, type: 'success' });
                return true;
            }

            return true; // New user goes to profile completion
        } catch (error) {
            showMessage({ message: 'Verification failed', type: 'danger' });
            return false;
        }
    };

    const completeProfile = async (name: string, role: UserRole) => {
        const newUser: User = {
            id: `usr_${Date.now()}`,
            phone: tempPhone,
            name: name || 'Player',
            role: role || UserRole.USER,
            wallet: {
                deposit: 100,
                winnings: 0,
                bonus: 50,
                get total() { return this.deposit + this.winnings + this.bonus; },
                get usable() { return this.deposit + this.winnings + (this.bonus * 0.1); }
            },
            stats: {
                matchesPlayed: 0,
                totalWinnings: 0,
                winRate: 0
            },
            createdAt: new Date().toISOString()
        };

        MockDatabase.addUser(newUser);
        await AsyncStorage.setItem('user_data', JSON.stringify(newUser));
        setState(prev => ({ ...prev, user: newUser }));
        showMessage({
            message: 'Account Created! 🎉',
            description: '₹150 Welcome Bonus added',
            type: 'success',
            duration: 3000
        });
    };

    const logout = async () => {
        await AsyncStorage.removeItem('user_data');
        setState(prev => ({ ...prev, user: null }));
        showMessage({ message: 'Logged out successfully', type: 'info' });
    };

    const addMoney = (amount: number) => {
        if (!state.user) return;
        const updated = { ...state.user };
        updated.wallet.deposit += amount;
        setState(prev => ({ ...prev, user: updated }));
        MockDatabase.updateUser(updated);
    };

    // Helper to restore wallet getter methods lost in JSON serialization
    const restoreWalletMethods = (user: any): User => ({
        ...user,
        wallet: {
            ...user.wallet,
            get total() { return this.deposit + this.winnings + this.bonus; },
            get usable() { return this.deposit + this.winnings + (this.bonus * 0.1); }
        }
    });

    return (
        <AuthContext.Provider value={{
            ...state,
            login,
            verifyOTP,
            completeProfile,
            logout,
            addMoney
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
