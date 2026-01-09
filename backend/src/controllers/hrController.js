const db = require('../config/db');

exports.getEmployees = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM employees');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.createEmployee = async (req, res) => {
    const { first_name, last_name, email, role_id, tenant_id } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO employees (first_name, last_name, email, role_id, tenant_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [first_name, last_name, email, role_id, tenant_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.clockIn = async (req, res) => {
    const { employee_id, lat, long } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO attendance_logs (employee_id, date, check_in_time, status) VALUES ($1, CURRENT_DATE, CURRENT_TIME, $2) RETURNING *',
            [employee_id, 'Present']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
