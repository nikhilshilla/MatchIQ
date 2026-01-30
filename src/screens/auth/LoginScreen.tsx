import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/constants';

// Local Assets
const LOGO_IMG = require('../../../assets/images/logo.png');

export const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', padding: 20, paddingTop: 50, alignItems: 'center', justifyContent: 'space-between' }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.dark} />
                </TouchableOpacity>
                <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Login / Register</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.header}>
                <Image source={LOGO_IMG} style={{ width: 60, height: 60, marginBottom: 10 }} resizeMode="contain" />

                <View style={styles.tabSwitch}>
                    <TouchableOpacity onPress={() => navigation.navigate('Phone')}>
                        <Text style={styles.inactiveTab}>Sign up</Text>
                    </TouchableOpacity>
                    <Text style={styles.orText}>or</Text>
                    <Text style={styles.activeTab}>Sign In</Text>
                </View>
            </View>

            <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialBtn}>
                    <Ionicons name="logo-facebook" size={24} color="#1877F2" />
                    <Text style={styles.socialText}>Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialBtn}>
                    <Ionicons name="logo-google" size={24} color="#DB4437" />
                    <Text style={styles.socialText}>Google</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 30 }}>
                <View style={{ flex: 1, height: 1, backgroundColor: '#eee' }} />
                <Text style={{ marginHorizontal: 10, color: '#999' }}>OR</Text>
                <View style={{ flex: 1, height: 1, backgroundColor: '#eee' }} />
            </View>

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Email or mobile no.</Text>
                    <TextInput style={styles.input} placeholder="Enter email or phone" />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Enter Password</Text>
                    <View style={styles.passwordContainer}>
                        <TextInput style={styles.input} secureTextEntry placeholder="Password" />
                        <Ionicons name="eye-outline" size={20} color="#666" />
                    </View>
                </View>

                <View style={styles.rowBetween}>
                    <TouchableOpacity style={styles.signInBtn} onPress={() => navigation.navigate('Phone')}>
                        <Text style={styles.signInText}>Sign in</Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Text style={styles.forgotText}>Forgot Password?</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    header: { alignItems: 'center', marginTop: 20 },
    tabSwitch: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 20
    },
    inactiveTab: { fontSize: 16, color: '#999', fontWeight: 'bold' },
    orText: { fontSize: 14, color: '#ccc' },
    activeTab: { fontSize: 20, color: COLORS.dark, fontWeight: 'bold', borderBottomWidth: 2, borderBottomColor: COLORS.primary },

    socialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginTop: 30
    },
    socialBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eee',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        gap: 10
    },
    socialText: { fontWeight: 'bold' },

    form: { paddingHorizontal: 30 },
    inputGroup: { marginBottom: 20 },
    inputLabel: { color: '#666', marginBottom: 8, fontSize: 12 },
    input: { flex: 1, fontSize: 16, color: COLORS.dark },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 8
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20
    },
    signInBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 40,
        paddingVertical: 12,
        borderRadius: 8
    },
    signInText: { color: 'white', fontWeight: 'bold' },
    forgotText: { color: COLORS.primary, fontSize: 12 }
});
