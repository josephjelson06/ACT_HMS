import TenantLayout from '@/features/tenant/layouts/TenantLayout';
import HRManagement from '@/features/tenant/views/HRManagement';

export default function HRPage() {
    return (
        <TenantLayout>
            <HRManagement />
        </TenantLayout>
    );
}
