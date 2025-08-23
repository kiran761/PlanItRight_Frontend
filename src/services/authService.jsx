import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const API_URL = 'https://planitright-backend-1.onrender.com/api/auth';
// const API_URL = 'http://localhost:8080/api/auth';

const register = (firstName, lastName, email, password) => {
  return axios.post(API_URL + '/register', {
    firstName,
    lastName,
    email,
    password,
  });
};

const login = async (email, password) => {
  const response = await axios.post(API_URL + '/login', {
    email,
    password,
  });
  // If the login is successful and we receive a token
  if (response.data.token) {
    // Store the user data (which includes the token) in Local Storage
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

const getUserEmail = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
        const decodedToken = jwtDecode(user.token);
        return decodedToken.sub; // 'sub' is the standard claim for subject (username/email)
    }
    return null;
};

export default {
  register,
  login,
  logout,
  getCurrentUser,
  getUserEmail,
};