import TenantLayout from '@/features/tenant/layouts/TenantLayout';
import HotelConfiguration from '@/features/tenant/views/HotelConfiguration';

export default function ConfigPage() {
    return (
        <TenantLayout>
            <HotelConfiguration />
        </TenantLayout>
    );
}
