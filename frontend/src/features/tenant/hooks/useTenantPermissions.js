import { useTenantAuth } from '../context/TenantAuthContext';

export function useTenantPermissions() {
    const { currentUser, hasPermission, canAccess } = useTenantAuth();

    const canPerform = (action) => {
        const actionPermissions = {
            // Operations
            'create_booking': ['operations'],
            'check_in': ['operations'],
            'check_out': ['operations'],
            'search_guest': ['operations'],

            // Housekeeping
            'update_room_status': ['housekeeping', 'operations'],
            'view_rooms': ['housekeeping', 'operations', 'config'],

            // HR
            'view_staff': ['hr'],
            'manage_attendance': ['hr'],
            'add_employee': ['hr'],

            // Configuration
            'manage_rooms': ['config'],
            'manage_rates': ['config'],
            'view_config': ['config'],
        };

        const requiredPermissions = actionPermissions[action] || [];
        return requiredPermissions.some((perm) => hasPermission(perm));
    };

    return {
        currentUser,
        canAccess,
        canPerform,
        hasPermission,
    };
}
