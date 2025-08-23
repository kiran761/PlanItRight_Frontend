import axios from 'axios';
import authHeader from './authHeader';

const API_BASE_URL = 'https://planitright-backend-1.onrender.com/api/events';
// const API_BASE_URL = 'http://localhost:8080/api/events';

const getVendorsForEvent = (eventId) => {
    return axios.get(`${API_BASE_URL}/${eventId}/vendors`, { headers: authHeader() });
};

const addVendorToEvent = (eventId, vendorData) => {
    return axios.post(`${API_BASE_URL}/${eventId}/vendors`, vendorData, { headers: authHeader() });
};

const updateVendor = (eventId, vendorId, vendorData) => {
    return axios.put(`${API_BASE_URL}/${eventId}/vendors/${vendorId}`, vendorData, { headers: authHeader() });
};

const deleteVendor = (eventId, vendorId) => {
    return axios.delete(`${API_BASE_URL}/${eventId}/vendors/${vendorId}`, { headers: authHeader() });
};

export default {
    getVendorsForEvent,
    addVendorToEvent,
    updateVendor,
    deleteVendor,
};