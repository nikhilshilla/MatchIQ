import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../utils/constants';
import { showMessage } from 'react-native-flash-message';

export const OtpScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
    const { phone } = route.params;
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(30);
    const { verifyOTP, user } = useAuth();
    const inputs = useRef<TextInput[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer(t => (t > 0 ? t - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (user) {
            navigation.replace('Main');
        }
    }, [user]);

    const handleChange = (text: string, index: number) => {
        if (text.length > 1) text = text[0];
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        if (text && index < 5) {
            inputs.current[index + 1].focus();
        }

        if (index === 5 && text) {
            handleVerify(newOtp.join(''));
        }
    };

    const handleBackspace = (index: number) => {
        if (!otp[index] && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    const handleVerify = async (code: string) => {
        if (code.length !== 6) return;

        setLoading(true);
        const isNew = await verifyOTP(code);
        setLoading(false);

        if (isNew && !user) {
            // In a real app we would navigate to profile setup. 
            // For now, let's just use what we have or fix based on AuthContext logic.
            // AuthContext verifyOTP logic says: "New user goes to profile completion" but returns true. 
            // Then completeProfile calls MockDatabase.addUser. 
            // The user snippet for OtpScreen says: navigation.navigate('ProfileSetup', { phone }); 
            // I need to implement ProfileSetup or just auto-complete for now if the user didn't provide it.
            // Actually, the user did NOT provide ProfileSetup in the request. 
            // I should ask or create a placeholder. Let's create a placeholder ProfileSetup or modify logic to auto-complete.
            // Looking at AuthContext, verifyOTP logic:
            // if (!isNewUser) ... setState(user). return true.
            // else return true.
            // So here if isNew is true and no user in state, we are indeed new.
            // I will implement a quick ProfileSetupScreen or just call completeProfile with defaults if screen is missing.
            // The user's code snippet has navigation.navigate('ProfileSetup', { phone });
            // I'll stick to the snippet provided but I need to make sure ProfileSetup exists.
            // Wait, the user did NOT provide ProfileSetup code. 
            // I'll make a simple implementation of it or handle it in AuthContext/OtpScreen.
            // For now, let's use the provided code but change navigation target to a new simple ProfileSetup screen I'll create.
            navigation.navigate('ProfileSetup', { phone });
        } else if (!isNew && user) {
            navigation.replace('Main');
        }
    };

    return (
        <LinearGradient colors={[COLORS.primary, '#1565C0']} style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.heading}>Enter OTP</Text>
                <Text style={styles.subHeading}>Code sent to +91 {phone}</Text>

                <View style={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={ref => { if (ref) inputs.current[index] = ref; }}
                            style={styles.otpInput}
                            maxLength={1}
                            keyboardType="number-pad"
                            value={digit}
                            onChangeText={text => handleChange(text, index)}
                            onKeyPress={({ nativeEvent }) => {
                                if (nativeEvent.key === 'Backspace') handleBackspace(index);
                            }}
                            editable={!loading}
                            selectTextOnFocus
                        />
                    ))}
                </View>

                <Text style={styles.hint}>Demo OTP: 123456</Text>

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={() => handleVerify(otp.join(''))}
                    disabled={loading || otp.join('').length !== 6}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.buttonText}>VERIFY</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.resendButton}
                    onPress={() => setTimer(30)}
                    disabled={timer > 0}
                >
                    <Text style={[styles.resendText, timer > 0 && { opacity: 0.5 }]}>
                        Resend OTP {timer > 0 ? `(${timer}s)` : ''}
                    </Text>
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
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    otpInput: {
        width: 48,
        height: 56,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    hint: {
        textAlign: 'center',
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 30,
        fontSize: 12
    },
    button: {
        backgroundColor: COLORS.secondary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: { color: COLORS.dark, fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
    resendButton: { marginTop: 24, alignSelf: 'center' },
    resendText: { color: 'white', fontSize: 14, fontWeight: '600' },
});
