import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';
import { UserRole } from '../../types';

export const ProfileSetupScreen: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
    const { completeProfile } = useAuth();
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name.trim()) return;
        setLoading(true);
        await completeProfile(name, UserRole.USER);
        setLoading(false);
        navigation.replace('Main');
    };

    return (
        <LinearGradient colors={[COLORS.primary, '#1565C0']} style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.heading}>Profile Setup</Text>
                <Text style={styles.subHeading}>Tell us your name to get started</Text>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter your name"
                        placeholderTextColor="rgba(255,255,255,0.5)"
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.button, !name.trim() && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={loading || !name.trim()}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.buttonText}>GET STARTED</Text>
                    )}
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, paddingHorizontal: 30, justifyContent: 'center' },
    heading: { fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 8 },
    subHeading: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginBottom: 40 },
    inputContainer: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    input: {
        color: 'white',
        fontSize: 18,
        padding: 20,
    },
    button: {
        backgroundColor: COLORS.secondary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        elevation: 8,
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: { color: COLORS.dark, fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
});
