const db = require('../config/db');

exports.searchGuests = async (req, res) => {
    const { query } = req.query;
    try {
        const result = await db.query(
            'SELECT * FROM guests WHERE full_name ILIKE $1 OR phone ILIKE $1 OR email ILIKE $1',
            [`%${query}%`]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getBookings = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM bookings');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.createBooking = async (req, res) => {
    const { tenant_id, guest_id, room_id, check_in_date, check_out_date, ai_confidence_score } = req.body;
    try {
        const result = await db.query(
            `INSERT INTO bookings (tenant_id, guest_id, room_id, check_in_date, check_out_date, ai_confidence_score, booking_status) 
             VALUES ($1, $2, $3, $4, $5, $6, 'Pending_Verification') RETURNING *`,
            [tenant_id, guest_id, room_id, check_in_date, check_out_date, ai_confidence_score]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.checkIn = async (req, res) => {
    const { id } = req.params; // booking_id
    try {
        // Start transaction
        await db.query('BEGIN');

        // Update booking status
        const bookingResult = await db.query(
            "UPDATE bookings SET booking_status = 'Checked-In' WHERE booking_id = $1 RETURNING *",
            [id]
        );

        if (bookingResult.rows.length === 0) {
            await db.query('ROLLBACK');
            return res.status(404).json({ message: 'Booking not found' });
        }

        const room_id = bookingResult.rows[0].room_id;

        // Update room status
        if (room_id) {
            await db.query(
                "UPDATE rooms SET current_status = 'Occupied' WHERE room_id = $1",
                [room_id]
            );
        }

        await db.query('COMMIT');
        res.json({ message: 'Check-in successful', booking: bookingResult.rows[0] });

    } catch (err) {
        await db.query('ROLLBACK');
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
