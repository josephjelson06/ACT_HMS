// Mock API Service for Super Admin Portal
// This simulates backend endpoints for development/testing before real API integration

const mockTenants = [
  {
    tenant_id: '550e8400-e29b-41d4-a716-446655440001',
    hotel_name: 'Grand Plaza Hotel',
    owner_name: 'John Smith',
    logo_url: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?h=200',
    plan: 'Silver',
    status: 'Active',
    next_billing_date: '2024-02-15',
    created_at: '2024-01-01',
    mrr: 5000,
  },
  {
    tenant_id: '550e8400-e29b-41d4-a716-446655440002',
    hotel_name: 'Riverside Inn',
    owner_name: 'Sarah Johnson',
    logo_url: 'https://images.pexels.com/photos/417344/pexels-photo-417344.jpeg?h=200',
    plan: 'Bronze',
    status: 'Active',
    next_billing_date: '2024-02-20',
    created_at: '2023-12-15',
    mrr: 2500,
  },
  {
    tenant_id: '550e8400-e29b-41d4-a716-446655440003',
    hotel_name: 'City Center Suites',
    owner_name: 'Michael Chen',
    logo_url: 'https://images.pexels.com/photos/1579274/pexels-photo-1579274.jpeg?h=200',
    plan: 'Gold',
    status: 'Active',
    next_billing_date: '2024-02-10',
    created_at: '2023-11-01',
    mrr: 8500,
  },
  {
    tenant_id: '550e8400-e29b-41d4-a716-446655440004',
    hotel_name: 'Lakeside Retreat',
    owner_name: 'Emily Davis',
    logo_url: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?h=200',
    plan: 'Silver',
    status: 'Suspended',
    next_billing_date: '2024-01-20',
    created_at: '2023-10-20',
    mrr: 4200,
  },
  {
    tenant_id: '550e8400-e29b-41d4-a716-446655440005',
    hotel_name: 'Mountain View Hotel',
    owner_name: 'Robert Wilson',
    logo_url: 'https://images.pexels.com/photos/417344/pexels-photo-417344.jpeg?h=200',
    plan: 'Bronze',
    status: 'Active',
    next_billing_date: '2024-02-25',
    created_at: '2023-09-10',
    mrr: 2800,
  },
];

const mockPlans = [
  {
    plan_id: 1,
    name: 'Bronze',
    price: 99,
    max_rooms: 50,
    max_staff: 10,
    features: ['Basic Dashboard', 'Up to 50 Rooms', 'Up to 10 Staff Members'],
  },
  {
    plan_id: 2,
    name: 'Silver',
    price: 249,
    max_rooms: 200,
    max_staff: 50,
    features: [
      'Advanced Analytics',
      'Up to 200 Rooms',
      'Up to 50 Staff Members',
      'Priority Support',
    ],
  },
  {
    plan_id: 3,
    name: 'Gold',
    price: 599,
    max_rooms: 1000,
    max_staff: 200,
    features: [
      'Full AI Integration',
      'Up to 1000 Rooms',
      'Up to 200 Staff Members',
      '24/7 Premium Support',
      'Custom Integrations',
    ],
  },
];

// Simulated delay for realistic API behavior
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApiService = {
  // Get admin dashboard statistics
  async getStats() {
    await delay();

    const activeTenants = mockTenants.filter((t) => t.status === 'Active').length;
    const totalMRR = mockTenants.reduce((sum, t) => sum + t.mrr, 0);
    const suspendedTenants = mockTenants.filter((t) => t.status === 'Suspended')
      .length;

    return {
      mrr: totalMRR,
      activeTenants,
      churnRate: ((suspendedTenants / mockTenants.length) * 100).toFixed(2),
      trialUsers: 12,
      revenueTrend: [
        { month: 'Jan', revenue: 35000 },
        { month: 'Feb', revenue: 42000 },
        { month: 'Mar', revenue: 48000 },
        { month: 'Apr', revenue: 52000 },
        { month: 'May', revenue: 58000 },
        { month: 'Jun', revenue: 65000 },
      ],
      signupsTrend: [
        { week: 'Week 1', signups: 8 },
        { week: 'Week 2', signups: 12 },
        { week: 'Week 3', signups: 15 },
        { week: 'Week 4', signups: 18 },
        { week: 'Week 5', signups: 22 },
      ],
    };
  },

  // Get all tenants
  async getTenants() {
    await delay();
    return mockTenants;
  },

  // Get single tenant
  async getTenant(tenantId) {
    await delay();
    return mockTenants.find((t) => t.tenant_id === tenantId) || null;
  },

  // Create new tenant
  async createTenant(data) {
    await delay();
    const newTenant = {
      tenant_id: 'temp-' + Date.now(),
      ...data,
      status: 'Active',
      created_at: new Date().toISOString(),
      mrr: 0,
      logo_url: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?h=200',
    };
    mockTenants.push(newTenant);
    return newTenant;
  },

  // Update tenant (edit plan, status, etc.)
  async updateTenant(tenantId, data) {
    await delay();
    const tenant = mockTenants.find((t) => t.tenant_id === tenantId);
    if (tenant) {
      Object.assign(tenant, data);
    }
    return tenant;
  },

  // Suspend/Unsuspend tenant
  async toggleTenantStatus(tenantId) {
    await delay();
    const tenant = mockTenants.find((t) => t.tenant_id === tenantId);
    if (tenant) {
      tenant.status = tenant.status === 'Active' ? 'Suspended' : 'Active';
    }
    return tenant;
  },

  // Impersonate tenant (get redirect URL)
  async impersonateTenant(tenantId) {
    await delay();
    const tenant = mockTenants.find((t) => t.tenant_id === tenantId);
    if (tenant) {
      return {
        success: true,
        redirectUrl: `https://${tenant.hotel_name.toLowerCase().replace(/\s+/g, '-')}.localhost:3001`,
        message: `Logging in as ${tenant.hotel_name}...`,
      };
    }
    return { success: false, message: 'Tenant not found' };
  },

  // Get subscription plans
  async getPlans() {
    await delay();
    return mockPlans;
  },

  // Update plan
  async updatePlan(planId, data) {
    await delay();
    const plan = mockPlans.find((p) => p.plan_id === planId);
    if (plan) {
      Object.assign(plan, data);
    }
    return plan;
  },

  // Get plan by ID
  async getPlan(planId) {
    await delay();
    return mockPlans.find((p) => p.plan_id === planId) || null;
  },
};
