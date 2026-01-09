const db = require('../config/db');

exports.listTenants = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM tenants');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.registerTenant = async (req, res) => {
    const { hotel_name, status } = req.body;

    if (!hotel_name) {
        return res.status(400).json({ message: 'Hotel name is required' });
    }

    try {
        const result = await db.query(
            'INSERT INTO tenants (hotel_name, status) VALUES ($1, $2) RETURNING *',
            [hotel_name, status || 'Active']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// SaaS Read-Only Methods
exports.getSubscriptions = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM tenant_subscriptions');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getPlans = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM subscription_plans');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getPayments = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM tenant_payments');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
