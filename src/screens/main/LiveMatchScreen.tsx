import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../utils/constants';

export const LiveMatchScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Live Match Screen</Text>
            <Text style={styles.subText}>Live simulation will be displayed here.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary
    },
    subText: {
        marginTop: 10,
        color: COLORS.textSecondary
    }
});
