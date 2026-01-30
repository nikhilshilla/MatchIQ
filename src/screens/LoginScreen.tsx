import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

export const LoginScreen = () => {
    const [phone, setPhone] = useState('9876543210');
    const [otp, setOtp] = useState('');
    const { login, verifyOtp } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        try {
            await login(phone);
            setStep(2);
        } catch (e) {
            alert('Error');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async () => {
        setLoading(true);
        try {
            await verifyOtp(otp || '123456');
        } catch (e) {
            alert('Error verifying');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Fantasy Sports Demo</Text>
            {step === 1 ? (
                <>
                    <TextInput
                        placeholder="Enter Phone Number"
                        value={phone}
                        onChangeText={setPhone}
                        style={styles.input}
                        keyboardType="phone-pad"
                    />
                    <Button title={loading ? "Sending..." : "Get OTP"} onPress={handleLogin} disabled={loading} />
                </>
            ) : (
                <>
                    <TextInput
                        placeholder="Enter OTP (any 6 digits)"
                        value={otp}
                        onChangeText={setOtp}
                        style={styles.input}
                        keyboardType="number-pad"
                    />
                    <Button title={loading ? "Verifying..." : "Verify OTP"} onPress={handleVerify} disabled={loading} />
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 20, borderRadius: 5 }
});
