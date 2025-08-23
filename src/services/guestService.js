import axios from 'axios';
import authHeader from './authHeader';

// The base URL needs the eventId, so we'll construct it in each function
const API_BASE_URL = 'https://planitright-backend-1.onrender.com/api/events';
// const API_BASE_URL = 'http://localhost:8080/api/events';

const getGuestsForEvent = (eventId) => {
  return axios.get(`${API_BASE_URL}/${eventId}/guests`, { headers: authHeader() });
};

const addGuestToEvent = (eventId, guestData) => {
  return axios.post(`${API_BASE_URL}/${eventId}/guests`, guestData, { headers: authHeader() });
};

// Add this new function for updating
const updateGuest = (eventId, guestId, guestData) => {
  return axios.put(`${API_BASE_URL}/${eventId}/guests/${guestId}`, guestData, { headers: authHeader() });
};

// Add this new function for deleting
const deleteGuest = (eventId, guestId) => {
  return axios.delete(`${API_BASE_URL}/${eventId}/guests/${guestId}`, { headers: authHeader() });
};

export default {
  getGuestsForEvent,
  addGuestToEvent,
  updateGuest,
  deleteGuest,
};