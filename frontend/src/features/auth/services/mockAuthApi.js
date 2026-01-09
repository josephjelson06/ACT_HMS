// Mock Authentication API
// Simulates backend authentication without requiring a real backend

const MOCK_USERS = [
    // Super Admin
    {
        id: 'sa1',
        email: 'admin@hms.com',
        password: 'admin123',
        name: 'Super Admin',
        type: 'super_admin',
    },

    // Tenant Users - Hotel Manager
    {
        id: 'tu1',
        email: 'manager@hotel.com',
        password: 'manager123',
        name: 'Carol Martinez',
        type: 'tenant',
        role: 'manager',
        tenantId: 'tenant_001',
    },

    // Tenant Users - Front Desk
    {
        id: 'tu2',
        email: 'desk@hotel.com',
        password: 'desk123',
        name: 'Alice Johnson',
        type: 'tenant',
        role: 'front_desk',
        tenantId: 'tenant_001',
    },

    // Tenant Users - Housekeeping
    {
        id: 'tu3',
        email: 'clean@hotel.com',
        password: 'clean123',
        name: 'Bob Williams',
        type: 'tenant',
        role: 'housekeeping',
        tenantId: 'tenant_001',
    },
];

// Simulated delay for realistic API behavior
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockAuthApi = {
    // Login with email and password
    async login(email, password) {
        await delay();

        const user = MOCK_USERS.find(
            (u) => u.email === email && u.password === password
        );

        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Return user data (excluding password)
        const { password: _, ...userData } = user;

        return {
            success: true,
            user: userData,
            token: `mock_token_${user.id}_${Date.now()}`,
        };
    },

    // Logout
    async logout() {
        await delay(200);
        return { success: true };
    },

    // Verify token (for session persistence)
    async verifyToken(token) {
        await delay(200);

        // Simple token validation
        if (!token || !token.startsWith('mock_token_')) {
            return { valid: false };
        }

        // Extract user ID from token
        const userId = token.split('_')[2];
        const user = MOCK_USERS.find((u) => u.id === userId);

        if (!user) {
            return { valid: false };
        }

        const { password: _, ...userData } = user;
        return { valid: true, user: userData };
    },

    // Get all demo users (for displaying on login page)
    getDemoUsers() {
        return MOCK_USERS.map((u) => ({
            email: u.email,
            password: u.password,
            name: u.name,
            type: u.type,
            role: u.role,
        }));
    },
};
