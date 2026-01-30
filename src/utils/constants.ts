export const GAME_CONSTANTS = {
    // Team Building
    TOTAL_PLAYERS: 11,
    TOTAL_CREDITS: 100,
    MAX_PER_TEAM: 7,
    MIN_PER_TEAM: 4,

    // Role Constraints
    CONSTRAINTS: {
        WK: { min: 1, max: 4 },
        BAT: { min: 3, max: 6 },
        BOWL: { min: 3, max: 6 },
        AR: { min: 1, max: 4 }
    },

    // Multipliers
    CAPTAIN_MULTIPLIER: 2,
    VICE_CAPTAIN_MULTIPLIER: 1.5,

    // Fantasy Points System
    POINTS: {
        RUN: 1,
        BOUNDARY_BONUS: 1,
        SIX_BONUS: 2,
        HALF_CENTURY_BONUS: 8,
        CENTURY_BONUS: 16,
        WICKET: 25,
        MAIDEN_OVER: 8,
        THREE_WICKET_HAUL: 8,
        FIVE_WICKET_HAUL: 16,
        CATCH: 8,
        STUMPING: 12,
        RUN_OUT: 12,

        // Economy Rate (min 2 overs)
        ECONOMY_BELOW_5: 6,
        ECONOMY_5_TO_6: 4,
        ECONOMY_9_TO_10: -2,
        ECONOMY_ABOVE_10: -4,

        // Strike Rate (min 10 balls)
        SR_ABOVE_170: 6,
        SR_150_TO_170: 4,
        SR_130_TO_150: 2,
        SR_60_TO_70: -2,
        SR_Below_60: -4
    },

    // Wallet
    WALLET: {
        BONUS_USABLE_PERCENT: 0.10, // 10% of entry fee can be bonus
        MIN_DEPOSIT: 10,
        MAX_DEPOSIT: 100000
    }
} as const;

export const INDIAN_STATES = [
    'Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh',
    'Gujarat', 'Maharashtra', 'Punjab', 'Haryana'
] as const;

export const DISTRICTS: Record<string, string[]> = {
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Meerut'],
    'Madhya Pradesh': ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
    'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal']
};

export const COLORS = {
    primary: '#1E88E5',
    secondary: '#FFC107',
    success: '#4CAF50',
    danger: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
    dark: '#212121',
    light: '#F5F5F5',
    white: '#FFFFFF',
    background: '#FAFAFA',
    card: '#FFFFFF',
    text: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    gradient: {
        start: '#667eea',
        end: '#764ba2'
    }
};
