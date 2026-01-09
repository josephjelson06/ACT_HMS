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

const fs = require('fs');
const path = require('path');

async function seed() {
    try {
        console.log('Connecting to database...');

        // -1. Reset Schema (Force clean slate for Dev)
        console.log('Resetting Schema...');
        await pool.query(`
          DROP TABLE IF EXISTS booking_services CASCADE;
          DROP TABLE IF EXISTS complaints CASCADE;
          DROP TABLE IF EXISTS bookings CASCADE;
          DROP TABLE IF EXISTS guests CASCADE;
          DROP TABLE IF EXISTS services_catalog CASCADE;
          DROP TABLE IF EXISTS rooms CASCADE;
          DROP TABLE IF EXISTS room_categories CASCADE;
          DROP TABLE IF EXISTS attendance_logs CASCADE;
          DROP TABLE IF EXISTS app_users CASCADE;
          DROP TABLE IF EXISTS employees CASCADE;
          DROP TABLE IF EXISTS roles CASCADE;
          DROP TABLE IF EXISTS tenant_payments CASCADE;
          DROP TABLE IF EXISTS tenant_subscriptions CASCADE;
          DROP TABLE IF EXISTS subscription_plans CASCADE;
          DROP TABLE IF EXISTS tenants CASCADE;

          DROP TYPE IF EXISTS tenant_status CASCADE;
          DROP TYPE IF EXISTS booking_status CASCADE;
          DROP TYPE IF EXISTS room_status CASCADE;
          DROP TYPE IF EXISTS payment_term CASCADE;
        `);

        // 0. Ensure Schema Exists
        console.log('Running Migrations (init.sql)...');
        const sqlPath = path.join(__dirname, 'init.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        await pool.query(sql);
        console.log('Schema created successfully.');

        console.log('Seeding database...');

        // 1. Roles
        console.log('Creating Roles...');
        const roles = ['SuperAdmin', 'Manager', 'Staff', 'Housekeeping'];
        for (const role of roles) {
            await pool.query(
                'INSERT INTO roles (role_name, permissions_level) VALUES ($1, $2) ON CONFLICT DO NOTHING',
                [role, 1]
            );
        }
        // Get Manager Role ID
        const roleRes = await pool.query("SELECT role_id FROM roles WHERE role_name = 'Manager'");
        const managerRoleId = roleRes.rows[0].role_id;

        // 2. Tenant
        console.log('Creating Demo Tenant...');
        const tenantRes = await pool.query(
            "INSERT INTO tenants (hotel_name, contact_email) VALUES ($1, $2) RETURNING tenant_id",
            ['Grand Demo Hotel', 'admin@demohotel.com']
        );
        const tenantId = tenantRes.rows[0].tenant_id;

        // 3. Employee
        console.log('Creating Admin Employee...');
        const matchEmail = 'admin@demohotel.com';
        // Check if exists
        const empCheck = await pool.query("SELECT * FROM employees WHERE email = $1", [matchEmail]);
        let empId;

        if (empCheck.rows.length === 0) {
            const empRes = await pool.query(
                "INSERT INTO employees (tenant_id, first_name, last_name, email, role_id) VALUES ($1, $2, $3, $4, $5) RETURNING employee_id",
                [tenantId, 'Admin', 'User', matchEmail, managerRoleId]
            );
            empId = empRes.rows[0].employee_id;
        } else {
            empId = empCheck.rows[0].employee_id;
        }

        // 4. App User (Login)
        console.log('Creating App User login...');
        const username = 'admin';
        const password = 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO app_users (employee_id, username, password_hash) 
       VALUES ($1, $2, $3) 
       ON CONFLICT (username) DO NOTHING`,
            [empId, username, hashedPassword]
        );

        // 5. Room Category & Room (For Booking Tests)
        console.log('Creating Default Room Configuration...');
        const catRes = await pool.query(
            "INSERT INTO room_categories (tenant_id, category_name, base_price_per_night, max_occupancy) VALUES ($1, 'Deluxe Standard', 150.00, 2) RETURNING category_id",
            [tenantId]
        );
        const catId = catRes.rows[0].category_id;

        await pool.query(
            "INSERT INTO rooms (tenant_id, category_id, room_number, current_status) VALUES ($1, $2, '101', 'Available')",
            [tenantId, catId]
        );

        console.log('------------------------------------------------');
        console.log('Seeding Complete!');
        console.log(`Tenant ID: ${tenantId}`);
        console.log(`Username: ${username}`);
        console.log(`Password: ${password}`);
        console.log('------------------------------------------------');

    } catch (err) {
        console.error('Seeding error:', err);
    } finally {
        pool.end();
    }
}

seed();
