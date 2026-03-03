import { api } from './api';

export const getUserList = async () => {
    try {
        const response = await api.get('/users');
        return response.data;
    } catch (error) {
        throw new Error('Error fetching user list');
    }
};

export const getUserById = async (userId) => {
    try {
        const response = await api.get(`/users/${userId}`);
        return response.data;
    } catch (error) {
        throw new Error(`Error fetching user with ID: ${userId}`);
    }
};

export const createUser = async (userData) => {
    try {
        const response = await api.post('/users', userData);
        return response.data;
    } catch (error) {
        throw new Error('Error creating user');
    }
};

export const updateUser = async (userId, userData) => {
    try {
        const response = await api.put(`/users/${userId}`, userData);
        return response.data;
    } catch (error) {
        throw new Error(`Error updating user with ID: ${userId}`);
    }
};

export const deleteUser = async (userId) => {
    try {
        await api.delete(`/users/${userId}`);
    } catch (error) {
        throw new Error(`Error deleting user with ID: ${userId}`);
    }
};