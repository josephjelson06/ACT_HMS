import TenantLayout from '@/features/tenant/layouts/TenantLayout';
import OperationsDashboard from '@/features/tenant/views/OperationsDashboard';

export default function DashboardPage() {
    return (
        <TenantLayout>
            <OperationsDashboard />
        </TenantLayout>
    );
}
