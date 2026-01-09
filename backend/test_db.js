const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

async function test() {
    try {
        console.log('Testing DB Connection...');
        const res = await pool.query('SELECT NOW() as now');
        console.log('DB Connected:', res.rows[0].now);
    } catch (err) {
        console.error('Test Failed:', err);
    } finally {
        pool.end();
    }
}

test();
