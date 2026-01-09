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
        console.log('Connecting to database for FULL SEED...');

        // 0. RESET & MIGRATION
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

        const sqlPath = path.join(__dirname, 'init.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        await pool.query(sql);
        console.log('Schema created successfully.');

        // 1. Roles
        console.log('Using pool for Roles...');
        const roles = ['SuperAdmin', 'Manager', 'Staff', 'Housekeeping', 'FrontDesk'];
        for (const role of roles) {
            await pool.query('INSERT INTO roles (role_name, permissions_level) VALUES ($1, $2)', [role, 1]);
        }
        const managerRoleId = (await pool.query("SELECT role_id FROM roles WHERE role_name = 'Manager'")).rows[0].role_id;
        const staffRoleId = (await pool.query("SELECT role_id FROM roles WHERE role_name = 'Staff'")).rows[0].role_id;

        // 2. Tenant
        console.log('Creating Tenants...');
        const tenantRes = await pool.query(
            "INSERT INTO tenants (hotel_name, contact_email, location, status) VALUES ($1, $2, $3, 'Active') RETURNING tenant_id",
            ['Grand Demo Hotel', 'admin@demohotel.com', 'New York, USA']
        );
        const tenantId = tenantRes.rows[0].tenant_id;

        // 3. Employees (Manager & Staff)
        console.log('Creating Employees...');
        // Manager
        const empRes = await pool.query(
            `INSERT INTO employees (tenant_id, first_name, last_name, email, role_id) VALUES ('${tenantId}', 'Admin', 'User', 'admin@demohotel.com', ${managerRoleId}) RETURNING employee_id`
        );
        const empId = empRes.rows[0].employee_id;

        // Staff
        const staffRes = await pool.query(
            `INSERT INTO employees (tenant_id, first_name, last_name, email, role_id) VALUES ('${tenantId}', 'John', 'Staff', 'staff@demohotel.com', ${staffRoleId}) RETURNING employee_id`
        );
        const staffId = staffRes.rows[0].employee_id;

        // 4. App Users (Logins)
        console.log('Creating Logins...');
        const passwordHash = await bcrypt.hash('password123', 10);
        await pool.query("INSERT INTO app_users (employee_id, username, password_hash) VALUES ($1, 'admin', $2)", [empId, passwordHash]);
        await pool.query("INSERT INTO app_users (employee_id, username, password_hash) VALUES ($1, 'staff', $2)", [staffId, passwordHash]);

        // 5. Room Configuration (Categories & Rooms)
        console.log('Creating Room Inventory...');
        // Categories
        const deluxeCat = (await pool.query(`INSERT INTO room_categories (tenant_id, category_name, base_price_per_night, max_occupancy) VALUES ('${tenantId}', 'Deluxe Sea View', 250.00, 2) RETURNING category_id`)).rows[0].category_id;
        const standardCat = (await pool.query(`INSERT INTO room_categories (tenant_id, category_name, base_price_per_night, max_occupancy) VALUES ('${tenantId}', 'Standard Room', 100.00, 2) RETURNING category_id`)).rows[0].category_id;
        const suiteCat = (await pool.query(`INSERT INTO room_categories (tenant_id, category_name, base_price_per_night, max_occupancy) VALUES ('${tenantId}', 'Presidential Suite', 500.00, 4) RETURNING category_id`)).rows[0].category_id;

        // Rooms
        await pool.query(`INSERT INTO rooms (tenant_id, category_id, room_number, current_status) VALUES ('${tenantId}', ${deluxeCat}, '101', 'Available')`);
        await pool.query(`INSERT INTO rooms (tenant_id, category_id, room_number, current_status) VALUES ('${tenantId}', ${deluxeCat}, '102', 'Occupied')`); // Occupied by test booking
        await pool.query(`INSERT INTO rooms (tenant_id, category_id, room_number, current_status) VALUES ('${tenantId}', ${standardCat}, '201', 'Dirty')`);
        await pool.query(`INSERT INTO rooms (tenant_id, category_id, room_number, current_status) VALUES ('${tenantId}', ${suiteCat}, '301', 'Maintenance')`);

        // 6. Services Catalog
        console.log('Creating Services...');
        const s1 = (await pool.query(`INSERT INTO services_catalog (tenant_id, service_name, default_price) VALUES ('${tenantId}', 'Spa Treatment', 80.00) RETURNING service_id`)).rows[0].service_id;
        const s2 = (await pool.query(`INSERT INTO services_catalog (tenant_id, service_name, default_price) VALUES ('${tenantId}', 'Airport Transfer', 50.00) RETURNING service_id`)).rows[0].service_id;
        const s3 = (await pool.query(`INSERT INTO services_catalog (tenant_id, service_name, default_price) VALUES ('${tenantId}', 'Breakfast Buffet', 25.00) RETURNING service_id`)).rows[0].service_id;

        // 7. Guests
        console.log('Creating Guests...');
        const g1 = (await pool.query(`INSERT INTO guests (tenant_id, full_name, email, phone) VALUES ('${tenantId}', 'Alice Wonderland', 'alice@example.com', '555-0101') RETURNING guest_id`)).rows[0].guest_id;
        const g2 = (await pool.query(`INSERT INTO guests (tenant_id, full_name, email, phone) VALUES ('${tenantId}', 'Bob Builder', 'bob@example.com', '555-0102') RETURNING guest_id`)).rows[0].guest_id;

        // 8. Bookings
        console.log('Creating Bookings...');
        // Active Booking (Checked-In)
        const b1 = (await pool.query(
            `INSERT INTO bookings (tenant_id, guest_id, room_id, check_in_date, check_out_date, booking_status, total_amount) 
             VALUES ('${tenantId}', '${g1}', (SELECT room_id FROM rooms WHERE room_number='102'), CURRENT_DATE, CURRENT_DATE + 3, 'Checked-In', 750.00) RETURNING booking_id`
        )).rows[0].booking_id;

        // Future Booking (Confirmed)
        const b2 = (await pool.query(
            `INSERT INTO bookings (tenant_id, guest_id, room_id, check_in_date, check_out_date, booking_status, total_amount) 
             VALUES ('${tenantId}', '${g2}', (SELECT room_id FROM rooms WHERE room_number='101'), CURRENT_DATE + 5, CURRENT_DATE + 7, 'Confirmed', 200.00) RETURNING booking_id`
        )).rows[0].booking_id;

        // 9. Booking Services (Extras)
        console.log('Adding Services to Booking...');
        await pool.query(`INSERT INTO booking_services (booking_id, service_id, quantity, price_at_time_of_booking) VALUES ('${b1}', ${s1}, 1, 80.00)`);
        await pool.query(`INSERT INTO booking_services (booking_id, service_id, quantity, price_at_time_of_booking) VALUES ('${b1}', ${s3}, 2, 25.00)`);

        // 10. Complaints
        console.log('Logging Complaints...');
        await pool.query(`INSERT INTO complaints (booking_id, category, description, status) VALUES ('${b1}', 'Housekeeping', 'AC not cooling enough', 'Open')`);

        // 11. Attendance Logs
        console.log('Logging Attendance...');
        await pool.query(`INSERT INTO attendance_logs (employee_id, date, status, check_in_time) VALUES ('${staffId}', CURRENT_DATE, 'Present', '09:00:00')`);

        console.log('------------------------------------------------');
        console.log('FULL SEED COMPLETE!');
        console.log(`Tenant: ${tenantId}`);
        console.log(`Admin User: admin / password123`);
        console.log(`Staff User: staff / password123`);
        console.log('------------------------------------------------');

    } catch (err) {
        console.error('Seeding Failed:', err);
    } finally {
        pool.end();
    }
}

seed();
