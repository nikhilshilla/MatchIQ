import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export const SplashScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { isLoading, user } = useAuth();
    const fadeAnim = new Animated.Value(0);
    const scaleAnim = new Animated.Value(0.5);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
            Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true })
        ]).start();

        const timer = setTimeout(() => {
            if (!isLoading) {
                if (user) {
                    navigation.replace('Main');
                } else {
                    navigation.replace('Auth', { screen: 'Phone' });
                }
            }
        }, 2500);

        return () => clearTimeout(timer);
    }, [isLoading, user]);

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
                <View style={styles.iconCircle}>
                    <Text style={styles.icon}>🏆</Text>
                </View>
                <Text style={styles.title}>LocalFantasy</Text>
                <Text style={styles.subtitle}>Play • Win • Celebrate</Text>
            </Animated.View>

            <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                <Text style={styles.footerText}>Trusted by 10L+ Players</Text>
                <View style={styles.dotContainer}>
                    {[0, 1, 2].map(i => (
                        <View key={i} style={[styles.dot, { opacity: 0.3 + (i * 0.3) }]} />
                    ))}
                </View>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    icon: {
        fontSize: 60,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: 'white',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 8,
        letterSpacing: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 60,
        alignItems: 'center',
    },
    footerText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 12,
    },
    dotContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'white',
    },
});
