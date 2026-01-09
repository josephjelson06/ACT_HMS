// Mock API Service for Tenant Portal
// Simulates backend endpoints for hotel operations

const mockBookings = [
    {
        id: 'b1',
        guestName: 'John Doe',
        guestEmail: 'john.doe@email.com',
        guestPhone: '+1-555-0101',
        roomNumber: '101',
        roomType: 'deluxe',
        status: 'confirmed',
        checkInDate: '2026-01-10',
        checkOutDate: '2026-01-15',
        totalAmount: 750,
        createdAt: '2026-01-05T10:00:00Z',
    },
    {
        id: 'b2',
        guestName: 'Jane Smith',
        guestEmail: 'jane.smith@email.com',
        guestPhone: '+1-555-0102',
        roomNumber: '102',
        roomType: 'suite',
        status: 'checked_in',
        checkInDate: '2026-01-08',
        checkOutDate: '2026-01-12',
        totalAmount: 1200,
        createdAt: '2026-01-03T14:30:00Z',
    },
    {
        id: 'b3',
        guestName: 'Robert Johnson',
        guestEmail: 'robert.j@email.com',
        guestPhone: '+1-555-0103',
        roomNumber: '201',
        roomType: 'standard',
        status: 'confirmed',
        checkInDate: '2026-01-12',
        checkOutDate: '2026-01-14',
        totalAmount: 300,
        createdAt: '2026-01-06T09:15:00Z',
    },
];

const mockRooms = [
    { id: 'r101', number: '101', type: 'deluxe', status: 'occupied', floor: 1, price: 150, guest: { name: 'John Doe', checkInDate: '2026-01-08', checkOutDate: '2026-01-12' } },
    { id: 'r102', number: '102', type: 'suite', status: 'occupied', floor: 1, price: 300, guest: { name: 'Jane Smith', checkInDate: '2026-01-08', checkOutDate: '2026-01-12' } },
    { id: 'r103', number: '103', type: 'standard', status: 'clean', floor: 1, price: 100 },
    { id: 'r104', number: '104', type: 'deluxe', status: 'dirty', floor: 1, price: 150 },
    { id: 'r201', number: '201', type: 'standard', status: 'occupied', floor: 2, price: 100, guest: { name: 'Robert Johnson', checkInDate: '2026-01-09', checkOutDate: '2026-01-14' } },
    { id: 'r202', number: '202', type: 'deluxe', status: 'clean', floor: 2, price: 150 },
    { id: 'r203', number: '203', type: 'suite', status: 'clean', floor: 2, price: 300 },
    { id: 'r204', number: '204', type: 'standard', status: 'dirty', floor: 2, price: 100 },
    { id: 'r301', number: '301', type: 'deluxe', status: 'clean', floor: 3, price: 150 },
    { id: 'r302', number: '302', type: 'suite', status: 'clean', floor: 3, price: 300 },
];

// Track today's revenue
let todaysRevenue = 0;
const todaysCheckIns = [];

const mockStaff = [
    {
        id: 's1',
        name: 'Alice Johnson',
        role: 'front_desk',
        email: 'alice@hotel.com',
        phone: '+1-555-1001',
        status: 'active',
        hireDate: '2024-06-15',
    },
    {
        id: 's2',
        name: 'Bob Williams',
        role: 'housekeeping',
        email: 'bob@hotel.com',
        phone: '+1-555-1002',
        status: 'active',
        hireDate: '2024-08-20',
    },
    {
        id: 's3',
        name: 'Carol Martinez',
        role: 'manager',
        email: 'carol@hotel.com',
        phone: '+1-555-1003',
        status: 'active',
        hireDate: '2023-03-10',
    },
    {
        id: 's4',
        name: 'David Lee',
        role: 'housekeeping',
        email: 'david@hotel.com',
        phone: '+1-555-1004',
        status: 'active',
        hireDate: '2025-01-05',
    },
];

const mockAttendance = [
    { id: 'a1', staffId: 's1', staffName: 'Alice Johnson', date: '2026-01-09', clockIn: '08:00', clockOut: '17:00', status: 'present' },
    { id: 'a2', staffId: 's2', staffName: 'Bob Williams', date: '2026-01-09', clockIn: '07:30', clockOut: '16:30', status: 'present' },
    { id: 'a3', staffId: 's3', staffName: 'Carol Martinez', date: '2026-01-09', clockIn: '09:00', clockOut: null, status: 'present' },
    { id: 'a4', staffId: 's4', staffName: 'David Lee', date: '2026-01-09', clockIn: '07:45', clockOut: '16:45', status: 'present' },
];

const mockRates = [
    { id: 'rate1', roomType: 'standard', basePrice: 100, weekendPrice: 120 },
    { id: 'rate2', roomType: 'deluxe', basePrice: 150, weekendPrice: 180 },
    { id: 'rate3', roomType: 'suite', basePrice: 300, weekendPrice: 350 },
];

// Simulated delay for realistic API behavior
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockTenantApi = {
    // ==================== BOOKINGS ====================

    // Get all bookings
    async getBookings() {
        await delay();
        return mockBookings;
    },

    // Get booking by ID
    async getBooking(bookingId) {
        await delay();
        return mockBookings.find((b) => b.id === bookingId) || null;
    },

    // Check room availability
    async checkAvailability(checkInDate, checkOutDate) {
        await delay();
        // Simple logic: return rooms that are 'clean' status
        const availableRooms = mockRooms.filter((r) => r.status === 'clean');
        return {
            available: availableRooms.length > 0,
            rooms: availableRooms,
            count: availableRooms.length,
        };
    },

    // Check-in a guest
    async checkInGuest(bookingId) {
        await delay();
        const booking = mockBookings.find((b) => b.id === bookingId);
        if (booking) {
            booking.status = 'checked_in';
            // Update room status to occupied
            const room = mockRooms.find((r) => r.number === booking.roomNumber);
            if (room) {
                room.status = 'occupied';
            }
        }
        return booking;
    },

    // Search guests
    async searchGuests(query) {
        await delay();
        const lowerQuery = query.toLowerCase();
        return mockBookings.filter(
            (b) =>
                b.guestName.toLowerCase().includes(lowerQuery) ||
                b.guestEmail.toLowerCase().includes(lowerQuery) ||
                b.roomNumber.includes(query)
        );
    },

    // Create new booking
    async createBooking(bookingData) {
        await delay();
        const newBooking = {
            id: 'b' + (mockBookings.length + 1),
            ...bookingData,
            status: 'confirmed',
            createdAt: new Date().toISOString(),
        };
        mockBookings.push(newBooking);
        return newBooking;
    },

    // ==================== ROOMS ====================

    // Get all rooms
    async getRooms() {
        await delay();
        return mockRooms;
    },

    // Get room by ID
    async getRoom(roomId) {
        await delay();
        return mockRooms.find((r) => r.id === roomId) || null;
    },

    // Update room status
    async updateRoomStatus(roomId, newStatus) {
        await delay();
        const room = mockRooms.find((r) => r.id === roomId);
        if (room) {
            room.status = newStatus;
        }
        return room;
    },

    // Add new room
    async addRoom(roomData) {
        await delay();
        const newRoom = {
            id: 'r' + roomData.number,
            ...roomData,
            status: roomData.guest ? 'occupied' : 'clean',
            guest: roomData.guest || null,
        };
        mockRooms.push(newRoom);
        return newRoom;
    },

    // Assign guest to room
    async assignGuestToRoom(roomId, guestData) {
        await delay();
        const room = mockRooms.find((r) => r.id === roomId);
        if (room) {
            room.guest = guestData;
            room.status = 'occupied';

            // Track today's revenue if check-in is today
            const today = new Date().toISOString().split('T')[0];
            if (guestData.checkInDate === today) {
                todaysRevenue += room.price;
                todaysCheckIns.push({
                    roomId,
                    guestName: guestData.name,
                    amount: room.price,
                    time: new Date().toISOString(),
                });
            }
        }
        return room;
    },

    // Remove guest from room (checkout)
    async removeGuestFromRoom(roomId) {
        await delay();
        const room = mockRooms.find((r) => r.id === roomId);
        if (room) {
            room.guest = null;
            room.status = 'dirty';
        }
        return room;
    },

    // ==================== STAFF / HR ====================

    // Get all employees
    async getEmployees() {
        await delay();
        return mockStaff;
    },

    // Get employee by ID
    async getEmployee(staffId) {
        await delay();
        return mockStaff.find((s) => s.id === staffId) || null;
    },

    // Get attendance logs
    async getAttendance(date = null) {
        await delay();
        if (date) {
            return mockAttendance.filter((a) => a.date === date);
        }
        return mockAttendance;
    },

    // Clock in staff
    async clockIn(staffId) {
        await delay();
        const staff = mockStaff.find((s) => s.id === staffId);
        if (staff) {
            const now = new Date();
            const timeString = now.toTimeString().slice(0, 5);
            const dateString = now.toISOString().split('T')[0];

            const attendance = {
                id: 'a' + (mockAttendance.length + 1),
                staffId: staff.id,
                staffName: staff.name,
                date: dateString,
                clockIn: timeString,
                clockOut: null,
                status: 'present',
            };
            mockAttendance.push(attendance);
            return attendance;
        }
        return null;
    },

    // ==================== CONFIGURATION ====================

    // Get pricing rates
    async getRates() {
        await delay();
        return mockRates;
    },

    // Update rate
    async updateRate(rateId, rateData) {
        await delay();
        const rate = mockRates.find((r) => r.id === rateId);
        if (rate) {
            Object.assign(rate, rateData);
        }
        return rate;
    },

    // Add new rate
    async addRate(rateData) {
        await delay();
        const newRate = {
            id: 'rate' + (mockRates.length + 1),
            ...rateData,
        };
        mockRates.push(newRate);
        return newRate;
    },

    // ==================== DASHBOARD STATS ====================

    // Get dashboard statistics
    async getDashboardStats() {
        await delay();
        const totalRooms = mockRooms.length;
        const occupiedRooms = mockRooms.filter((r) => r.status === 'occupied').length;
        const cleanRooms = mockRooms.filter((r) => r.status === 'clean').length;
        const dirtyRooms = mockRooms.filter((r) => r.status === 'dirty').length;
        const todayCheckIns = mockBookings.filter((b) => b.checkInDate === '2026-01-09').length;
        const todayCheckOuts = mockBookings.filter((b) => b.checkOutDate === '2026-01-09').length;

        // Calculate today's revenue from rooms with guests checked in today
        const today = new Date().toISOString().split('T')[0];
        const todayRevenue = mockRooms
            .filter((r) => r.guest && r.guest.checkInDate === today)
            .reduce((sum, r) => sum + r.price, 0);

        return {
            totalRooms,
            occupiedRooms,
            availableRooms: cleanRooms,
            dirtyRooms,
            occupancyRate: ((occupiedRooms / totalRooms) * 100).toFixed(1),
            todayCheckIns,
            todayCheckOuts,
            todaysRevenue: todayRevenue,
            totalBookings: mockBookings.length,
            activeStaff: mockStaff.filter((s) => s.status === 'active').length,
        };
    },

    // Get today's revenue details
    async getTodaysRevenue() {
        await delay();
        const today = new Date().toISOString().split('T')[0];
        const revenueRooms = mockRooms.filter((r) => r.guest && r.guest.checkInDate === today);

        return {
            total: revenueRooms.reduce((sum, r) => sum + r.price, 0),
            checkIns: revenueRooms.length,
            details: revenueRooms.map((r) => ({
                roomNumber: r.number,
                guestName: r.guest.name,
                amount: r.price,
                type: r.type,
            })),
        };
    },
};
