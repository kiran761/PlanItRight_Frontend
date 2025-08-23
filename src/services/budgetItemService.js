import axios from 'axios';
import authHeader from './authHeader';

// const API_BASE_URL = 'http://localhost:8080/api/events';
const API_BASE_URL = 'https://planitright-backend-1.onrender.com/api/events';

const getBudgetItemsForEvent = (eventId) => {
    return axios.get(`${API_BASE_URL}/${eventId}/budget-items`, { headers: authHeader() });
};

const addBudgetItemToEvent = (eventId, budgetData) => {
    return axios.post(`${API_BASE_URL}/${eventId}/budget-items`, budgetData, { headers: authHeader() });
};

const updateBudgetItem = (eventId, budgetItemId, budgetData) => {
    return axios.put(`${API_BASE_URL}/${eventId}/budget-items/${budgetItemId}`, budgetData, { headers: authHeader() });
};

const deleteBudgetItem = (eventId, budgetItemId) => {
    return axios.delete(`${API_BASE_URL}/${eventId}/budget-items/${budgetItemId}`, { headers: authHeader() });
};

export default {
    getBudgetItemsForEvent,
    addBudgetItemToEvent,
    updateBudgetItem,
    deleteBudgetItem,
};