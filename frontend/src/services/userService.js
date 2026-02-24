import axios from 'axios';

const API_URL = '/api/users/';

// Get user token from localStorage
const getToken = () => {
  const userInfo = localStorage.getItem('userInfo');
  return userInfo ? JSON.parse(userInfo).token : null;
};

// Config for authorized requests
const getConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

// Get all users (Admin)
const getAllUsers = async () => {
  const response = await axios.get(API_URL, getConfig());
  return response.data;
};

// Get user by ID (Admin)
const getUserById = async (id) => {
  const response = await axios.get(API_URL + id, getConfig());
  return response.data;
};

// Update user (Admin)
const updateUser = async (id, userData) => {
  const response = await axios.put(API_URL + id, userData, getConfig());
  return response.data;
};

// Delete user (Admin)
const deleteUser = async (id) => {
  const response = await axios.delete(API_URL + id, getConfig());
  return response.data;
};

const userService = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

export default userService;
