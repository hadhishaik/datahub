export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
    return password.length >= 8; // Minimum 8 characters
};

export const validateUsername = (username: string): boolean => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/; // 3 to 20 characters, alphanumeric and underscores
    return usernameRegex.test(username);
};

export const validateFileSize = (file: File, maxSizeMB: number): boolean => {
    const maxSizeBytes = maxSizeMB * 1024 * 1024; // Convert MB to Bytes
    return file.size <= maxSizeBytes;
};

export const validateRequiredField = (value: string): boolean => {
    return value.trim() !== '';
};