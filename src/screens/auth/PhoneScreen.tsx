import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Animated,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';
import { showMessage } from 'react-native-flash-message';

export const PhoneScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const shakeAnim = useRef(new Animated.Value(0)).current;

    const shake = () => {
        Animated.sequence([
            Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]).start();
    };

    const handleContinue = async () => {
        if (phone.length !== 10) {
            shake();
            showMessage({ message: 'Enter 10-digit mobile number', type: 'warning' });
            return;
        }

        setLoading(true);
        const success = await login(phone);
        setLoading(false);

        if (success) {
            navigation.navigate('OTP', { phone });
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <LinearGradient colors={[COLORS.primary, '#1565C0']} style={styles.gradient}>
                <View style={styles.content}>
                    <Text style={styles.heading}>Enter Mobile Number</Text>
                    <Text style={styles.subHeading}>We will send you a confirmation code</Text>

                    <Animated.View style={[styles.inputContainer, { transform: [{ translateX: shakeAnim }] }]}>
                        <View style={styles.countryCode}>
                            <Text style={styles.code}>🇮🇳 +91</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="9876543210"
                            placeholderTextColor="rgba(255,255,255,0.5)"
                            keyboardType="number-pad"
                            maxLength={10}
                            value={phone}
                            onChangeText={setPhone}
                            editable={!loading}
                        />
                    </Animated.View>

                    <TouchableOpacity
                        style={[styles.button, phone.length !== 10 && styles.buttonDisabled]}
                        onPress={handleContinue}
                        disabled={loading || phone.length !== 10}
                    >
                        {loading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text style={styles.buttonText}>CONTINUE</Text>
                        )}
                    </TouchableOpacity>

                    <View style={styles.terms}>
                        <Text style={styles.termsText}>
                            By continuing, you agree to our{' '}
                            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                            <Text style={styles.termsLink}>Privacy Policy</Text>
                        </Text>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>🔒 100% Secure & Verified</Text>
                </View>
            </LinearGradient>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    gradient: { flex: 1, paddingHorizontal: 30 },
    content: { flex: 1, justifyContent: 'center' },
    heading: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8
    },
    subHeading: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 40
    },
    inputContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    countryCode: {
        paddingHorizontal: 20,
        paddingVertical: 18,
        borderRightWidth: 1,
        borderRightColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
    },
    code: { color: 'white', fontSize: 16, fontWeight: '600' },
    input: {
        flex: 1,
        color: 'white',
        fontSize: 20,
        fontWeight: '600',
        letterSpacing: 2,
        paddingHorizontal: 20,
    },
    button: {
        backgroundColor: COLORS.secondary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: {
        color: COLORS.dark,
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1
    },
    terms: { marginTop: 24, alignItems: 'center' },
    termsText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, textAlign: 'center' },
    termsLink: { color: 'white', fontWeight: 'bold' },
    footer: { marginBottom: 40, alignItems: 'center' },
    footerText: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
});
