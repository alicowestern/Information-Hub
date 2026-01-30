const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return {
        'Content-Type': 'application/json',
        ...(user?.token && { Authorization: `Bearer ${user.token}` }),
    };
};

export const api = {
    // Auth
    register: async (userData) => {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        if (!response.ok) throw new Error((await response.json()).message);
        const data = await response.json();
        localStorage.setItem('user', JSON.stringify(data));
        return data;
    },

    login: async (userData) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        if (!response.ok) throw new Error((await response.json()).message);
        const data = await response.json();
        localStorage.setItem('user', JSON.stringify(data));
        return data;
    },

    logout: () => {
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('user'));
    },

    // Resources
    getResources: async (params = {}) => {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${API_URL}/resources?${query}`);
        if (!response.ok) throw new Error('Failed to fetch resources');
        return response.json();
    },

    createResource: async (resourceData) => {
        const response = await fetch(`${API_URL}/resources`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(resourceData),
        });
        if (!response.ok) throw new Error((await response.json()).message);
        return response.json();
    },

    // User Profile
    getUserProfile: async () => {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to fetch user profile');
        return response.json();
    },

    getUserResources: async (userId) => {
        const response = await fetch(`${API_URL}/resources/user/${userId}`, {
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to fetch user resources');
        return response.json();
    },
    // Admin
    getPendingResources: async () => {
        const response = await fetch(`${API_URL}/resources/pending`, {
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to fetch pending resources');
        return response.json();
    },

    verifyResource: async (id) => {
        const response = await fetch(`${API_URL}/resources/${id}/verify`, {
            method: 'PATCH',
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to verify resource');
        return response.json();
    },

    deleteResource: async (id) => {
        const response = await fetch(`${API_URL}/resources/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to delete resource');
        return response.json();
    },
};
