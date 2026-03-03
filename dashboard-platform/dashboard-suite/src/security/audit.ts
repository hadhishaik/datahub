import { logAction } from './logger';
import { getCurrentUser } from '../services/auth.service';

export const auditAction = (action: string, details: object) => {
    const user = getCurrentUser();
    const timestamp = new Date().toISOString();

    const auditLog = {
        user: user ? user.username : 'Unknown',
        action,
        details,
        timestamp,
    };

    logAction(auditLog);
};

export const getAuditLogs = async () => {
    // Placeholder for fetching audit logs from the server
    // This function should call an API endpoint to retrieve logs
};