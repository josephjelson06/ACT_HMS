# HMS Super Admin Portal

A comprehensive administration dashboard for managing multi-tenant hotel operations in the Hotel Management System.

## Overview

The Super Admin Portal is a Next.js application that provides complete control over tenant management, subscription plans, and system monitoring for hotel administrators.

## Features

### 1. Dashboard (`/admin/dashboard`)
- **KPI Cards**: Display key metrics including:
  - Total Monthly Recurring Revenue (MRR)
  - Active Tenants count
  - Churn Rate percentage
  - Trial Users count
- **Charts**: Visual representation of:
  - Revenue Trend (last 6 months)
  - New Signups (last 5 weeks)
- **Real-time refresh**: Update statistics on demand

### 2. Tenant Registry (`/admin/tenants`)
- **Tenant Table** with columns:
  - Hotel Name (with logo)
  - Owner Name
  - Subscription Plan (Bronze/Silver/Gold)
  - Status (Active/Suspended)
  - Next Billing Date
- **Actions per tenant**:
  - Edit Plan: Change subscription tier
  - Suspend/Activate: Toggle tenant status
  - Login as Tenant: Impersonate for debugging
- **Search & Filter**: Find tenants quickly
- **Pagination**: Handle large tenant lists

### 3. Onboarding Wizard (`/admin/onboard`)
- **4-Step Form Process**:
  1. Hotel Information (Name, Subdomain, Owner)
  2. Admin Credentials (Email, Password)
  3. Plan Selection (Bronze/Silver/Gold)
  4. Review & Confirm
- **Form Validation**:
  - Required field validation
  - Email format validation
  - Password strength requirements (min 6 chars)
  - Subdomain format validation (lowercase, hyphens only)
- **Success Confirmation**: Display new tenant details after creation

### 4. Subscription Plans (`/admin/plans`)
- **Editable Plan Cards** for Bronze, Silver, and Gold tiers
- **Configurable Parameters**:
  - Monthly Price (USD)
  - Maximum Rooms (slider: 10-1000)
  - Maximum Staff Members (slider: 5-200)
- **Features Display**: List included features per plan
- **Plan Comparison Table**: Quick reference for all tiers
- **Real-time Updates**: Save changes instantly

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.jsx                 # Root layout
│   │   ├── globals.css                # Global styles
│   │   ├── page.jsx                   # Landing page
│   │   └── admin/
│   │       ├── layout.jsx             # Admin layout wrapper
│   │       ├── dashboard/
│   │       │   └── page.jsx           # Dashboard view
│   │       ├── tenants/
│   │       │   └── page.jsx           # Tenant Registry view
│   │       ├── onboard/
│   │       │   └── page.jsx           # Onboarding Wizard view
│   │       └── plans/
│   │           └── page.jsx           # Plans view
│   └── features/
│       └── super-admin/
│           ├── components/
│           │   ├── StatCard.jsx       # KPI card component
│           │   ├── TenantTable.jsx    # Tenant management table
│           │   ├── PlanCard.jsx       # Editable plan card
│           │   ├── Modal.jsx          # Reusable modal
│           │   └── Chart.jsx          # Chart visualizations
│           ├── layouts/
│           │   ├── AdminLayout.jsx    # Main admin layout
│           │   ├── AdminHeader.jsx    # Top navigation header
│           │   └── AdminSidebar.jsx   # Left sidebar navigation
│           └── services/
│               └── mockApi.js         # Mock API service
├── public/
├── package.json
├── jsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser and navigate to
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## Mock API Service

The application uses a mock API service (`src/features/super-admin/services/mockApi.js`) that simulates backend endpoints. This allows for full functionality testing before backend integration.

### Endpoints

#### Get Admin Statistics
```javascript
// GET /api/admin/stats
const stats = await mockApiService.getStats();
// Returns: { mrr, activeTenants, churnRate, trialUsers, revenueTrend[], signupsTrend[] }
```

#### Tenant Management
```javascript
// GET /api/admin/tenants
const tenants = await mockApiService.getTenants();

// GET /api/admin/tenants/:id
const tenant = await mockApiService.getTenant(tenantId);

// POST /api/admin/tenants
const newTenant = await mockApiService.createTenant({
  hotel_name: 'Hotel Name',
  owner_name: 'Owner Name',
  email: 'admin@hotel.com',
  plan: 'Silver'
});

// PUT /api/admin/tenants/:id
const updated = await mockApiService.updateTenant(tenantId, {
  plan: 'Gold'
});

// Suspend/Unsuspend
const toggled = await mockApiService.toggleTenantStatus(tenantId);

// Impersonate tenant
const result = await mockApiService.impersonateTenant(tenantId);
// Returns: { success: true, redirectUrl: '...' }
```

#### Plan Management
```javascript
// GET /api/admin/plans
const plans = await mockApiService.getPlans();

// GET /api/admin/plans/:id
const plan = await mockApiService.getPlan(planId);

// PUT /api/admin/plans/:id
const updated = await mockApiService.updatePlan(planId, {
  price: 299,
  max_rooms: 300,
  max_staff: 100
});
```

## Styling

The application uses **Tailwind CSS** for styling with a professional color scheme:

- **Primary**: Blue (#3b82f6) - Main actions and highlights
- **Secondary**: Green (#10b981) - Success states
- **Accent**: Amber (#f59e0b) - Warnings
- **Error**: Red (#ef4444) - Destructive actions

## Data Model

### Tenant Object
```javascript
{
  tenant_id: 'uuid',
  hotel_name: 'string',
  owner_name: 'string',
  logo_url: 'string',
  plan: 'Bronze' | 'Silver' | 'Gold',
  status: 'Active' | 'Suspended',
  next_billing_date: 'YYYY-MM-DD',
  created_at: 'ISO-8601',
  mrr: 'number'
}
```

### Plan Object
```javascript
{
  plan_id: 'number',
  name: 'string',
  price: 'number',
  max_rooms: 'number',
  max_staff: 'number',
  features: ['string']
}
```

## Backend Integration Guide

### Transitioning from Mock to Real API

1. **Install Supabase Client** (Already included in package.json)
   ```bash
   npm install @supabase/supabase-js
   ```

2. **Create Backend Service** (`src/services/supabaseApi.js`)
   ```javascript
   import { createClient } from '@supabase/supabase-js';

   const supabase = createClient(
     process.env.NEXT_PUBLIC_SUPABASE_URL,
     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
   );

   export const supabaseApiService = {
     async getStats() {
       // Query Supabase for stats
     },
     // ... other methods
   };
   ```

3. **Replace Mock Calls** in components
   ```javascript
   // Change from:
   import { mockApiService } from '@/features/super-admin/services/mockApi';

   // To:
   import { supabaseApiService } from '@/services/supabaseApi';
   ```

4. **Environment Variables**
   Add to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   ```

### Required Database Schema Updates

The following fields should be added to the `tenants` table in the backend:
- `owner_name` (VARCHAR)
- `logo_url` (VARCHAR)
- `next_billing_date` (DATE)
- `mrr` (DECIMAL)

The `subscriptions` table should track:
- `plan_id` reference to plans
- Billing cycle information

## Testing

### Testing Checklist

- [ ] Dashboard loads and displays KPI cards
- [ ] Charts render without errors
- [ ] Tenant table displays all tenants
- [ ] Plan edit modal opens and saves changes
- [ ] Suspend/unsuspend functionality works
- [ ] Impersonate button shows redirect URL
- [ ] Onboarding wizard completes all 4 steps
- [ ] Form validation works correctly
- [ ] Plan cards display editable fields
- [ ] Responsive design on mobile (< 768px)
- [ ] Navigation between admin views works

## Performance Considerations

- **Mock API Delay**: Mock endpoints have 500ms delay for realistic UX
- **Code Splitting**: Next.js automatically splits code per route
- **Image Optimization**: Pexels stock photos used for hotel logos
- **Build Size**: ~100KB First Load JS per admin route

## Future Enhancements

- [ ] Real-time WebSocket updates for dashboard metrics
- [ ] Advanced filtering and search in tenant table
- [ ] Bulk tenant actions (suspend multiple tenants)
- [ ] Custom date range selection for analytics
- [ ] Audit logs for admin actions
- [ ] Two-factor authentication for super admin
- [ ] Tenant usage analytics
- [ ] Custom plan creation

## Troubleshooting

### Module Not Found Errors
- Ensure `jsconfig.json` exists with correct path aliases
- Clear `.next` folder: `rm -rf .next && npm run build`

### Styling Not Applied
- Verify Tailwind CSS is configured in `tailwind.config.js`
- Check CSS imports in root layout
- Clear browser cache

### Build Errors
- Run `npm install` to ensure all dependencies are present
- Check Node.js version (requires 18+)
- Review build output for specific errors

## Support

For issues or questions about the Super Admin Portal implementation, refer to the inline code comments and this documentation.

---

**Last Updated**: January 2024
**Version**: 1.0.0
**Status**: Production Ready (Mock Data)
