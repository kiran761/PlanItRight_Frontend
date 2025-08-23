import axios from 'axios';
import authHeader from './authHeader';

const API_URL = 'https://planitright-backend-1.onrender.com/api/events';
// const API_URL = 'http://localhost:8080/api/events';


const getAllEvents = () => {
  return axios.get(API_URL, { headers: authHeader() });
};

const createEvent = (eventData) => {
  return axios.post(API_URL, eventData, { headers: authHeader() });
};

const getEventById = (id) => {
  return axios.get(API_URL + `/${id}`, { headers: authHeader() });
};

// Add this new function for updating
const updateEvent = (id, eventData) => {
  return axios.put(API_URL + `/${id}`, eventData, { headers: authHeader() });
};

// Add this new function for deleting
const deleteEvent = (id) => {
  return axios.delete(API_URL + `/${id}`, { headers: authHeader() });
};

export default {
  getAllEvents,
  createEvent,
  getEventById,
  updateEvent, 
  deleteEvent, 
};