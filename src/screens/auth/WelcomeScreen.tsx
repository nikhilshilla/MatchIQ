import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/constants';

// Local Assets
const LOGO_IMG = require('../../../assets/images/logo.png');

export const WelcomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={styles.topSection}>
                <View style={styles.logoContainer}>
                    <Image source={LOGO_IMG} style={styles.logo} resizeMode="contain" />
                </View>
            </View>

            <LinearGradient colors={[COLORS.primary, '#00bfa5']} style={styles.bottomSheet}>
                <Text style={styles.welcomeTitle}>Welcome</Text>
                <Text style={styles.welcomeText}>
                    Welcome to Match IQ! We're glad you have decided to join us. By Continuing, you accept Match IQ's T&C
                </Text>

                <TouchableOpacity
                    style={styles.playBtn}
                    onPress={() => navigation.replace('Login')}
                >
                    <Text style={styles.playText}>Let's Play</Text>
                </TouchableOpacity>

                <View style={styles.footerLinks}>
                    <TouchableOpacity>
                        <Text style={styles.linkText}>Have a referral code? Enter a code</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.loginText}>Already a user? Log in</Text>
                    </TouchableOpacity>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    topSection: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white'
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    logo: {
        width: 150,
        height: 150
    },
    bottomSheet: {
        flex: 0.6,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 30,
        justifyContent: 'center'
    },
    welcomeTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15
    },
    welcomeText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
        lineHeight: 22,
        marginBottom: 30
    },
    playBtn: {
        backgroundColor: 'white',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 20
    },
    playText: {
        color: COLORS.primary,
        fontWeight: 'bold',
        fontSize: 16
    },
    footerLinks: {
        alignItems: 'center',
        gap: 15
    },
    linkText: {
        color: 'white',
        opacity: 0.9,
        textDecorationLine: 'underline'
    },
    loginText: {
        color: 'white',
        fontWeight: 'bold'
    }
});
