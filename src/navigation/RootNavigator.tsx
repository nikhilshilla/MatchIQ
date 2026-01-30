import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { SplashScreen } from '../screens/auth/SplashScreen';
import { WelcomeScreen } from '../screens/auth/WelcomeScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { OtpScreen } from '../screens/auth/OtpScreen';
import { ProfileSetupScreen } from '../screens/auth/ProfileSetupScreen';
import { HomeScreen } from '../screens/main/HomeScreen';
import { WalletScreen } from '../screens/main/WalletScreen';
import { TournamentDetailScreen } from '../screens/main/TournamentDetailScreen';
import { TeamCreateScreen } from '../screens/main/TeamCreateScreen';
import { LiveMatchScreen } from '../screens/main/LiveMatchScreen';
import { JoinContestScreen } from '../screens/main/JoinContestScreen';
import { ContestLobbyScreen } from '../screens/main/ContestLobbyScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { COLORS } from '../utils/constants';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Phone" component={LoginScreen} />
        <Stack.Screen name="OTP" component={OtpScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
    </Stack.Navigator>
);

const MainTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                const icons: any = {
                    Home: focused ? 'home' : 'home-outline',
                    MyMatches: focused ? 'trophy' : 'trophy-outline',
                    Wallet: focused ? 'wallet' : 'wallet-outline',
                    Profile: focused ? 'person' : 'person-outline',
                };
                return <Ionicons name={icons[route.name]} size={size} color={color} />;
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
            tabBarStyle: {
                paddingBottom: 8,
                paddingTop: 8,
                height: 65,
                backgroundColor: 'white',
                borderTopWidth: 0,
                elevation: 10,
            },
        })}
    >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
        <Tab.Screen name="MyMatches" component={HomeScreen} options={{ title: 'My Games' }} />
        <Tab.Screen name="Wallet" component={WalletScreen} options={{ title: 'Wallet' }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Me' }} />
    </Tab.Navigator>
);

export const RootNavigator = () => {
    const { isLoading, user } = useAuth();

    if (isLoading) {
        return <SplashScreen navigation={{ replace: () => { } }} />;
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
                <Stack.Screen name="Auth" component={AuthStack} />
            ) : (
                <Stack.Screen name="Main" component={MainTabs} />
            )}
            <Stack.Screen name="ContestLobby" component={ContestLobbyScreen as any} />
            <Stack.Screen name="TournamentDetail" component={TournamentDetailScreen as any} />
            <Stack.Screen name="JoinContest" component={JoinContestScreen as any} />
            <Stack.Screen name="TeamCreate" component={TeamCreateScreen as any} />
            <Stack.Screen name="LiveMatch" component={LiveMatchScreen as any} />
        </Stack.Navigator>
    );
};
