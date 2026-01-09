const db = require('../config/db');

exports.getComplaints = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM complaints ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getServices = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM services_catalog');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getBookingServices = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT bs.*, s.service_name 
            FROM booking_services bs
            JOIN services_catalog s ON bs.service_id = s.service_id
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
