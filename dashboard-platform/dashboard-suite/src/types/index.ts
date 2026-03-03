export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'nominee';
    createdAt: Date;
    updatedAt: Date;
}

export interface File {
    id: string;
    name: string;
    size: number;
    type: string;
    uploadedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface EmergencyRequest {
    id: string;
    userId: string;
    description: string;
    status: 'pending' | 'approved' | 'denied';
    createdAt: Date;
    updatedAt: Date;
}

export interface MonitoringData {
    id: string;
    activity: string;
    timestamp: Date;
    userId: string;
}

export interface SecurityLog {
    id: string;
    action: string;
    timestamp: Date;
    userId: string;
    status: 'success' | 'failure';
}

export interface NominationProfile {
    id: string;
    nomineeId: string;
    status: string;
    details: string;
    createdAt: Date;
    updatedAt: Date;
}