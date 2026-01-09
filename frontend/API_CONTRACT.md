# Super Admin Portal - API Contract

## Overview
This document defines the API contract between the Super Admin Portal frontend and the backend service. Currently implemented using mock data in `src/features/super-admin/services/mockApi.js`.

## Base URL
```
Development: http://localhost:8000/api
Production: [to be configured]
```

## Authentication
Currently not enforced in mock implementation. Integrate with Supabase Auth in production.

## Endpoints

### 1. Admin Statistics

#### GET /api/admin/stats
Returns key performance indicators for the dashboard.

**Response:**
```json
{
  "mrr": 65000,
  "activeTenants": 5,
  "churnRate": "20.00",
  "trialUsers": 12,
  "revenueTrend": [
    { "month": "Jan", "revenue": 35000 },
    { "month": "Feb", "revenue": 42000 },
    ...
  ],
  "signupsTrend": [
    { "week": "Week 1", "signups": 8 },
    { "week": "Week 2", "signups": 12 },
    ...
  ]
}
```

---

### 2. Tenant Management

#### GET /api/admin/tenants
Returns list of all tenants with their current information.

**Response:**
```json
[
  {
    "tenant_id": "550e8400-e29b-41d4-a716-446655440001",
    "hotel_name": "Grand Plaza Hotel",
    "owner_name": "John Smith",
    "logo_url": "https://...",
    "plan": "Silver",
    "status": "Active",
    "next_billing_date": "2024-02-15",
    "created_at": "2024-01-01T00:00:00Z",
    "mrr": 5000
  },
  ...
]
```

**Status Codes:**
- `200`: Success
- `401`: Unauthorized
- `500`: Server error

---

#### GET /api/admin/tenants/:tenant_id
Returns details for a specific tenant.

**Parameters:**
- `tenant_id` (path): UUID of the tenant

**Response:** (Single tenant object - see above)

**Status Codes:**
- `200`: Success
- `404`: Tenant not found
- `401`: Unauthorized

---

#### POST /api/admin/tenants
Creates a new tenant account.

**Request Body:**
```json
{
  "hotel_name": "string (required)",
  "owner_name": "string (required)",
  "email": "string (required, valid email)",
  "plan": "Bronze | Silver | Gold (required)",
  "password": "string (required, min 6 chars)"
}
```

**Response:** (Newly created tenant object)
```json
{
  "tenant_id": "uuid",
  "hotel_name": "New Hotel",
  "owner_name": "Owner Name",
  "status": "Active",
  "plan": "Silver",
  "created_at": "2024-01-09T...",
  "mrr": 0
}
```

**Status Codes:**
- `201`: Created successfully
- `400`: Bad request (validation error)
- `409`: Conflict (tenant already exists)
- `401`: Unauthorized

---

#### PUT /api/admin/tenants/:tenant_id
Updates a tenant's information.

**Parameters:**
- `tenant_id` (path): UUID of the tenant

**Request Body:**
```json
{
  "plan": "Bronze | Silver | Gold (optional)",
  "status": "Active | Suspended (optional)",
  "owner_name": "string (optional)",
  ...
}
```

**Response:** (Updated tenant object)

**Status Codes:**
- `200`: Success
- `400`: Bad request
- `404`: Tenant not found
- `401`: Unauthorized

---

#### POST /api/admin/tenants/:tenant_id/toggle-status
Toggles tenant status between Active and Suspended.

**Parameters:**
- `tenant_id` (path): UUID of the tenant

**Response:**
```json
{
  "tenant_id": "uuid",
  "status": "Active | Suspended"
}
```

**Status Codes:**
- `200`: Success
- `404`: Tenant not found
- `401`: Unauthorized

---

#### POST /api/admin/tenants/:tenant_id/impersonate
Generates a redirect URL for admin to login as the tenant.

**Parameters:**
- `tenant_id` (path): UUID of the tenant

**Response:**
```json
{
  "success": true,
  "redirectUrl": "https://tenant-subdomain.localhost:3001/auth/admin-login",
  "message": "Logging in as Grand Plaza Hotel..."
}
```

**Status Codes:**
- `200`: Success
- `404`: Tenant not found
- `401`: Unauthorized

---

### 3. Subscription Plans

#### GET /api/admin/plans
Returns all subscription plans.

**Response:**
```json
[
  {
    "plan_id": 1,
    "name": "Bronze",
    "price": 99,
    "max_rooms": 50,
    "max_staff": 10,
    "features": ["Basic Dashboard", "Up to 50 Rooms", ...]
  },
  {
    "plan_id": 2,
    "name": "Silver",
    "price": 249,
    "max_rooms": 200,
    "max_staff": 50,
    "features": ["Advanced Analytics", ...]
  },
  {
    "plan_id": 3,
    "name": "Gold",
    "price": 599,
    "max_rooms": 1000,
    "max_staff": 200,
    "features": ["Full AI Integration", ...]
  }
]
```

**Status Codes:**
- `200`: Success
- `401`: Unauthorized

---

#### GET /api/admin/plans/:plan_id
Returns a specific plan.

**Parameters:**
- `plan_id` (path): ID of the plan (1, 2, or 3)

**Response:** (Single plan object - see above)

**Status Codes:**
- `200`: Success
- `404`: Plan not found
- `401`: Unauthorized

---

#### PUT /api/admin/plans/:plan_id
Updates plan pricing and limits.

**Parameters:**
- `plan_id` (path): ID of the plan

**Request Body:**
```json
{
  "price": "number (optional, > 0)",
  "max_rooms": "number (optional, 10-1000)",
  "max_staff": "number (optional, 5-200)",
  "features": ["string"] (optional)
}
```

**Response:** (Updated plan object)

**Status Codes:**
- `200`: Success
- `400`: Bad request (invalid data)
- `404`: Plan not found
- `401`: Unauthorized

---

## Error Responses

### Standard Error Format
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "status": 400
}
```

### Common Error Codes
- `VALIDATION_ERROR`: Request validation failed
- `NOT_FOUND`: Resource not found
- `UNAUTHORIZED`: Authentication required
- `FORBIDDEN`: Insufficient permissions
- `CONFLICT`: Resource already exists
- `INTERNAL_ERROR`: Server error

---

## Rate Limiting
Not currently enforced. Implement rate limiting in production.

---

## Versioning
Current API Version: v1
Header: `X-API-Version: 1`

---

## Migration from Mock to Real Backend

### Step 1: Create Backend Service
Create `src/services/supabaseApi.js`:
```javascript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export const supabaseApiService = {
  async getStats() {
    // Query Supabase and return stats
  },
  // ... implement all endpoints
};
```

### Step 2: Update Imports
Replace all instances of:
```javascript
import { mockApiService } from '@/features/super-admin/services/mockApi';
```

With:
```javascript
import { supabaseApiService } from '@/services/supabaseApi';
```

### Step 3: Handle Authentication
Wrap API calls with auth checks:
```javascript
const { data: { user } } = await supabase.auth.getUser();
if (!user) {
  // Redirect to login
}
```

---

## Testing the API

### Using cURL
```bash
# Get stats
curl http://localhost:8000/api/admin/stats

# Get tenants
curl http://localhost:8000/api/admin/tenants

# Create tenant
curl -X POST http://localhost:8000/api/admin/tenants \
  -H "Content-Type: application/json" \
  -d '{
    "hotel_name": "Test Hotel",
    "owner_name": "Test Owner",
    "email": "test@hotel.com",
    "plan": "Silver"
  }'
```

### Using Frontend Mock Service
```javascript
import { mockApiService } from '@/features/super-admin/services/mockApi';

// Test in browser console
mockApiService.getStats().then(console.log);
mockApiService.getTenants().then(console.log);
```

---

## Support & Contact

For API-related questions or issues, refer to the backend repository or contact the development team.

**Last Updated**: January 2024
