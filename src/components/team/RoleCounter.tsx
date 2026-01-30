import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../utils/constants';

interface Props {
    wk: number;
    bat: number;
    ar: number;
    bowl: number;
    errors: string[];
}

export const RoleCounter: React.FC<Props> = ({ wk, bat, ar, bowl, errors }) => {
    const roles = [
        { code: 'WK', label: 'WK', count: wk, min: 1, max: 4 },
        { code: 'BAT', label: 'BAT', count: bat, min: 3, max: 6 },
        { code: 'AR', label: 'AR', count: ar, min: 1, max: 4 },
        { code: 'BOWL', label: 'BW', count: bowl, min: 3, max: 6 },
    ];

    return (
        <View style={styles.container}>
            {roles.map((role) => {
                // Logic: Valid only if count is within range (inclusive)
                const isValid = role.count >= role.min && role.count <= role.max;
                const isActive = role.count > 0;

                return (
                    <View key={role.code} style={styles.roleBox}>
                        <View style={[
                            styles.iconCircle,
                            isActive && styles.activeCircle,
                            !isValid && role.count > 0 && styles.errorCircle
                        ]}>
                            <Text style={[
                                styles.codeText,
                                isActive && styles.activeText,
                                !isValid && role.count > 0 && styles.errorText
                            ]}>
                                {role.code}
                            </Text>
                        </View>
                        <Text style={[
                            styles.countText,
                            isActive && styles.activeCount,
                            !isValid && role.count > 0 && styles.errorCount
                        ]}>
                            {role.count}
                        </Text>

                        {errors.some(e => e.includes(role.label)) && (
                            <View style={styles.tooltip}>
                                <Text style={styles.tooltipText}>{role.label} should be {role.min}-{role.max}</Text>
                            </View>
                        )}
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    roleBox: { alignItems: 'center', position: 'relative' },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5
    },
    activeCircle: { backgroundColor: COLORS.primary },
    errorCircle: { backgroundColor: '#ffebee' },
    codeText: { color: '#999', fontWeight: 'bold', fontSize: 12 },
    activeText: { color: 'white' },
    errorText: { color: '#c62828' },
    countText: { color: '#999', fontSize: 14, fontWeight: 'bold' },
    activeCount: { color: COLORS.primary },
    errorCount: { color: '#c62828' },
    tooltip: {
        position: 'absolute',
        bottom: -30,
        backgroundColor: '#333',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        zIndex: 100
    },
    tooltipText: { color: 'white', fontSize: 11, fontWeight: '600' }
});
