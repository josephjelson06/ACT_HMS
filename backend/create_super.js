const { Pool } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

async function createSuperAdmin() {
    try {
        console.log('Connecting to database...');

        // 1. Get Tenant ID
        const tenantRes = await pool.query("SELECT tenant_id FROM tenants WHERE contact_email = 'admin@demohotel.com'");
        if (tenantRes.rows.length === 0) {
            throw new Error('Tenant not found. Run seed.js first.');
        }
        const tenantId = tenantRes.rows[0].tenant_id;
        console.log('Found Tenant ID:', tenantId);

        // 2. Get SuperAdmin Role ID
        const roleRes = await pool.query("SELECT role_id FROM roles WHERE role_name = 'SuperAdmin'");
        if (roleRes.rows.length === 0) {
            throw new Error('SuperAdmin role not found.');
        }
        const roleId = roleRes.rows[0].role_id;
        console.log('Found SuperAdmin Role ID:', roleId);

        // 3. Create Employee
        console.log('Creating SuperAdmin Employee...');
        // We use hardcoded email to be safe
        const email = 'super@atc.com';

        // Check if exists
        const empCheck = await pool.query("SELECT * FROM employees WHERE email = $1", [email]);
        let empId;

        if (empCheck.rows.length === 0) {
            // Hardcoded SQL to avoid bind errors if any
            const empRes = await pool.query(
                `INSERT INTO employees (tenant_id, first_name, last_name, email, role_id) VALUES ('${tenantId}', 'Super', 'Admin', '${email}', ${roleId}) RETURNING employee_id`
            );
            empId = empRes.rows[0].employee_id;
        } else {
            console.log('SuperAdmin employee already exists.');
            empId = empCheck.rows[0].employee_id;
        }
        console.log('SuperAdmin Employee ID:', empId);

        // 4. Create App User
        console.log('Creating SuperAdmin Login...');
        const password = 'supersecret';
        const hashedPassword = await bcrypt.hash(password, 10);
        const username = 'superadmin';

        await pool.query(
            "INSERT INTO app_users (employee_id, username, password_hash) VALUES ($1, $2, $3) ON CONFLICT (username) DO NOTHING",
            [empId, username, hashedPassword]
        );

        console.log('------------------------------------------------');
        console.log('SuperAdmin Created Successfully!');
        console.log(`Username: ${username}`);
        console.log(`Password: ${password}`);
        console.log('------------------------------------------------');

    } catch (err) {
        console.error('Error creating SuperAdmin:', err);
    } finally {
        pool.end();
    }
}

createSuperAdmin();
