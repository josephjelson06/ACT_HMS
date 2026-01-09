import TenantLayout from '@/features/tenant/layouts/TenantLayout';
import HousekeepingView from '@/features/tenant/views/HousekeepingView';

export default function HousekeepingPage() {
    return (
        <TenantLayout>
            <HousekeepingView />
        </TenantLayout>
    );
}
