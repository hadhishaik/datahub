// This file contains TypeScript type definitions used across the application.

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'nominee';
    createdAt: Date;
    updatedAt: Date;
}

export interface EmergencyRequest {
    id: string;
    userId: string;
    description: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: Date;
    updatedAt: Date;
}

export interface File {
    id: string;
    userId: string;
    fileName: string;
    fileType: string;
    fileSize: number;
    status: 'uploaded' | 'processing' | 'completed' | 'failed';
    createdAt: Date;
    updatedAt: Date;
}

export interface MonitoringData {
    cpuUsage: number;
    memoryUsage: number;
    diskSpace: number;
    uptime: number;
}

export interface Notification {
    id: string;
    userId: string;
    message: string;
    read: boolean;
    createdAt: Date;
}