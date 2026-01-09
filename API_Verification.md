# API Verification & Testing Guide

This guide provides `curl` commands to verify the operational status of the Hotel Management System Backend.

## Prerequisites
1.  **Backend Server** must be running on port 8000 (`npm run start`).
2.  **Database** must be seeded with initial data.
    *   Run: `cd hotel-management-system/backend && node seed.js`
    *   This resets the schema and creates a default Admin user.

## Test Cases

### 1. Health Check
Verify the server is up.
```bash
curl -X GET http://localhost:8000/api/health
```
**Expected Response:** `{"status":"UP", ...}`

---

### 2. Authentication (Login)
Get an access token.
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password123"}'
```
**Expected Response:** JSON containing `token`, `refresh_token`, and user details.
> **Note:** Copy the `token` value for subsequent requests (replace `<YOUR_TOKEN>`).

---

### 3. Tenant Management (Admin)
List all hotels (Tenants).
```bash
curl -X GET http://localhost:8000/api/v1/admin/tenants
```
**Expected Response:** JSON array containing "Grand Demo Hotel".

---

### 4. HR Module
List all employees (Should show the Admin user created by seed).
```bash
curl -X GET http://localhost:8000/api/v1/hr/employees
```

---

### 5. Hotel Configuration
Create a new Room.
```bash
curl -X POST http://localhost:8000/api/v1/config/rooms \
  -H "Content-Type: application/json" \
  -d '{
    "room_number": "101",
    "type": "Deluxe",
    "price_per_night": 150.00,
    "tenant_id": "<TENANT_ID_FROM_LOGIN_OR_SEED_OUTPUT>"
  }'
```
> **Note:** For MVP, `tenant_id` is passed manually in some endpoints. In production, it should be extracted from the Token.

---

### 6. Operations (Bookings)
#### Search Guest
```bash
curl -X GET "http://localhost:8000/api/v1/guests/search?query=Admin"
```

#### Create Booking
```bash
curl -X POST http://localhost:8000/api/v1/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "tenant_id": "<TENANT_ID>",
    "room_id": 1,
    "check_in_date": "2024-05-01",
    "check_out_date": "2024-05-05",
    "ai_confidence_score": 0.98
  }'
```
**Expected Response:** `booking_id` with status `Pending_Verification`.

#### Check-In
```bash
curl -X POST http://localhost:8000/api/v1/bookings/<BOOKING_ID>/check-in
```
**Expected Response:** Message "Check-in successful".

---

### 7. AI Integration
Test the Intent Parsing endpoint.
```bash
curl -X POST http://localhost:8000/api/v1/ai/parse-intent \
  -H "Content-Type: application/json" \
  -d '{"transcript": "I want to book a deluxe room for next Tuesday"}'
```
**Expected Response:** JSON with `intent: "BOOK_ROOM"` and mocked entities.
