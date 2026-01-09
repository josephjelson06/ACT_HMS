const db = require('../config/db');

exports.getRooms = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM rooms');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.createRoom = async (req, res) => {
    const { room_number, type, price_per_night, tenant_id } = req.body;
    // tenant_id should come from auth token in real app

    try {
        const result = await db.query(
            'INSERT INTO rooms (room_number, type, price_per_night, tenant_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [room_number, type, price_per_night, tenant_id] // simplified for MVP
        );
        res.status(201).json(result.rows[0]);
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
