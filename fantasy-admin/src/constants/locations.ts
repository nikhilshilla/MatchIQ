export const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
];

export const DISTRICTS: Record<string, string[]> = {
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
    'Himachal Pradesh': ['Shimla', 'Manali', 'Dharamshala', 'Kullu', 'Mandi'],
    // Add default empty arrays for other states to avoid crashes
    'Andhra Pradesh': [], 'Arunachal Pradesh': [], 'Assam': [], 'Bihar': [], 'Chhattisgarh': [], 'Goa': [],
    'Haryana': [], 'Jharkhand': [], 'Karnataka': [], 'Kerala': [], 'Madhya Pradesh': [], 'Manipur': [],
    'Meghalaya': [], 'Mizoram': [], 'Nagaland': [], 'Odisha': [], 'Punjab': [], 'Sikkim': [],
    'Tamil Nadu': [], 'Telangana': [], 'Tripura': [], 'Uttar Pradesh': [], 'Uttarakhand': [], 'West Bengal': []
};
