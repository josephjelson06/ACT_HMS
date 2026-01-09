'use client';

import { useTenantPermissions } from '../hooks/useTenantPermissions';

export default function PermissionGate({ permission, action, children, fallback = null }) {
    const { canAccess, canPerform } = useTenantPermissions();

    let hasAccess = false;

    if (permission) {
        hasAccess = canAccess(permission);
    } else if (action) {
        hasAccess = canPerform(action);
    }

    if (!hasAccess) {
        return fallback || (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <div className="text-4xl mb-2">🚫</div>
                <h3 className="text-lg font-semibold text-red-900 mb-1">Access Denied</h3>
                <p className="text-sm text-red-700">
                    You don't have permission to access this resource.
                </p>
            </div>
        );
    }

    return <>{children}</>;
}
