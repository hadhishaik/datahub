import axios from 'axios';
import { API_BASE_URL } from './api';

const fileService = {
    uploadFile: async (file: File): Promise<any> => {
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post(`${API_BASE_URL}/files/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } catch (error) {
            throw new Error('File upload failed: ' + error.message);
        }
    },

    getFiles: async (): Promise<any> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/files`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch files: ' + error.message);
        }
    },

    deleteFile: async (fileId: string): Promise<any> => {
        try {
            const response = await axios.delete(`${API_BASE_URL}/files/${fileId}`);
            return response.data;
        } catch (error) {
            throw new Error('File deletion failed: ' + error.message);
        }
    },

    getFileDetails: async (fileId: string): Promise<any> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/files/${fileId}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch file details: ' + error.message);
        }
    },
};

export default fileService;