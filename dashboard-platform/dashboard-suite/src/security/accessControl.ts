import { UserRole } from '../types';

const accessControl = {
    roles: {
        admin: {
            canManageUsers: true,
            canViewReports: true,
            canManageFiles: true,
            canAccessEmergencyRequests: true,
            canViewSecurityLogs: true,
        },
        user: {
            canManageProfile: true,
            canSubmitRequests: true,
            canManageFiles: true,
            canViewDashboard: true,
        },
        nominee: {
            canViewNominationProfile: true,
            canSubmitEmergencyRequests: true,
            canAccessFiles: true,
        },
    },

    hasAccess: (role: UserRole, action: string): boolean => {
        const permissions = accessControl.roles[role];
        return permissions ? permissions[action] || false : false;
    },
};

export default accessControl;