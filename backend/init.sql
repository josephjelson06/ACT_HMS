-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums (Idempotent)
DO $$ BEGIN
    CREATE TYPE tenant_status AS ENUM ('Active', 'Suspended');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE booking_status AS ENUM ('Confirmed', 'Checked-In', 'Cancelled', 'Pending_Verification');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE room_status AS ENUM ('Available', 'Occupied', 'Maintenance', 'Dirty', 'Clean');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_term AS ENUM ('Monthly', 'Yearly');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Module 1: SaaS & Tenancy (SuperAdmin)

-- Tenants Table (The Hotel Profile)
CREATE TABLE IF NOT EXISTS tenants (
    tenant_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hotel_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255),
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),
    location TEXT,
    status tenant_status DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Subscription Plans Table (The Menu of Services)
CREATE TABLE IF NOT EXISTS subscription_plans (
    plan_id SERIAL PRIMARY KEY,
    plan_name VARCHAR(50) NOT NULL,
    max_rooms INT,
    max_staff INT,
    is_attendance_enabled BOOLEAN DEFAULT FALSE
);

-- Tenant Subscriptions Table (The Active Contract)
CREATE TABLE IF NOT EXISTS tenant_subscriptions (
    subscription_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    plan_id INT REFERENCES subscription_plans(plan_id),
    start_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    valid_until TIMESTAMP WITH TIME ZONE,
    payment_term payment_term,
    is_active BOOLEAN DEFAULT TRUE
);

-- Tenant Payments Table (The Money Trail)
CREATE TABLE IF NOT EXISTS tenant_payments (
    payment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    amount_paid DECIMAL(10, 2) NOT NULL,
    transaction_proof_url TEXT,
    payment_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    invoice_status VARCHAR(50)
);

-- Module 2: HR & Access Control (Staff)

-- Roles Table
CREATE TABLE IF NOT EXISTS roles (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL,
    permissions_level INT
);

-- Employees Table (The Person)
CREATE TABLE IF NOT EXISTS employees (
    employee_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(50),
    email VARCHAR(255),
    role_id INT REFERENCES roles(role_id),
    hire_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- App Users Table (The Login)
CREATE TABLE IF NOT EXISTS app_users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(employee_id) ON DELETE CASCADE,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    last_login TIMESTAMP WITH TIME ZONE
);

-- Attendance Logs Table
CREATE TABLE IF NOT EXISTS attendance_logs (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(employee_id) ON DELETE CASCADE,
    date DATE NOT NULL,
    status VARCHAR(20), -- Present/Absent
    check_in_time TIME,
    check_out_time TIME
);

-- Module 3: Rooms & Inventory (The Hotel Core)

-- Room Categories Table (The Configuration)
CREATE TABLE IF NOT EXISTS room_categories (
    category_id SERIAL PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    category_name VARCHAR(100) NOT NULL,
    base_price_per_night DECIMAL(10, 2) NOT NULL,
    max_occupancy INT
);

-- Rooms Table (The Physical Inventory)
CREATE TABLE IF NOT EXISTS rooms (
    room_id SERIAL PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    category_id INT REFERENCES room_categories(category_id),
    room_number VARCHAR(20) NOT NULL,
    current_status room_status DEFAULT 'Available'
);

-- Services Catalog Table (Extras)
CREATE TABLE IF NOT EXISTS services_catalog (
    service_id SERIAL PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    service_name VARCHAR(100) NOT NULL,
    default_price DECIMAL(10, 2)
);

-- Module 4: Guests & Operations

-- Guests Table (The Profile)
CREATE TABLE IF NOT EXISTS guests (
    guest_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    email VARCHAR(255),
    id_proof_type VARCHAR(50),
    id_proof_number VARCHAR(100),
    voice_biometric_hash TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Bookings Table (The Transaction)
CREATE TABLE IF NOT EXISTS bookings (
    booking_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(tenant_id) ON DELETE CASCADE,
    guest_id UUID REFERENCES guests(guest_id) ON DELETE SET NULL,
    room_id INT REFERENCES rooms(room_id),
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    booking_status booking_status DEFAULT 'Pending_Verification',
    total_amount DECIMAL(10, 2),
    ai_confidence_score FLOAT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Booking Services Table (Line Items)
CREATE TABLE IF NOT EXISTS booking_services (
    booking_service_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID REFERENCES bookings(booking_id) ON DELETE CASCADE,
    service_id INT REFERENCES services_catalog(service_id),
    quantity INT DEFAULT 1,
    price_at_time_of_booking DECIMAL(10, 2)
);

-- Complaints Table
CREATE TABLE IF NOT EXISTS complaints (
    complaint_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID REFERENCES bookings(booking_id) ON DELETE CASCADE,
    category VARCHAR(50),
    description TEXT,
    status VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
