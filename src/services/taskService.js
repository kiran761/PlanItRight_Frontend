import axios from 'axios';
import authHeader from './authHeader';

const API_BASE_URL = 'https://planitright-backend-1.onrender.com/api/events';
// const API_BASE_URL = 'http://localhost:8080/api/events';

const getTasksForEvent = (eventId) => {
    return axios.get(`${API_BASE_URL}/${eventId}/tasks`, { headers: authHeader() });
};

const addTaskToEvent = (eventId, taskData) => {
    return axios.post(`${API_BASE_URL}/${eventId}/tasks`, taskData, { headers: authHeader() });
};

const updateTask = (eventId, taskId, taskData) => {
    return axios.put(`${API_BASE_URL}/${eventId}/tasks/${taskId}`, taskData, { headers: authHeader() });
};

const deleteTask = (eventId, taskId) => {
    return axios.delete(`${API_BASE_URL}/${eventId}/tasks/${taskId}`, { headers: authHeader() });
};

export default {
    getTasksForEvent,
    addTaskToEvent,
    updateTask,
    deleteTask,
};