const BASE_URL = 'http://localhost:5000/api';

async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
    }
    return data;
}

export const getUsers = () => request('/users');

export const createUser = (body) =>
    request('/users', { method: 'POST', body: JSON.stringify(body) });

export const getResources = () => request('/resources');

export const createResource = (body) =>
    request('/resources', { method: 'POST', body: JSON.stringify(body) });

export const updateResource = (resourceId, body) =>
    request(`/resources/${resourceId}`, { method: 'PUT', body: JSON.stringify(body) });

export const deleteResource = (resourceId) =>
    request(`/resources/${resourceId}`, { method: 'DELETE' });

export const addService = (resourceId, body) =>
    request(`/resources/${resourceId}/services`, { method: 'POST', body: JSON.stringify(body) });

export const getActiveSessions = () => request('/sessions?status=ACTIVE');

export const startUsage = (body) =>
    request('/usage/start', { method: 'POST', body: JSON.stringify(body) });

export const stopUsage = (sessionId, body = {}) =>
    request(`/usage/${sessionId}/stop`, { method: 'POST', body: JSON.stringify(body) });

export const getBills = () => request('/bills');
