import axios from "axios";

const API = "http://localhost:3000/users";

// Get all users with matching email
export const getUserByEmail = async (email) => {
  const response = await axios.get(API, {
    params: { email }
  });

  return response.data;
};

// Check whether username exists
export const checkUsername = async (username) => {
  const response = await axios.get(API, {
    params: { username }
  });

  return response.data.length > 0;
};

// Register new user
export const registerUser = async (userData) => {
  const response = await axios.post(API, userData);

  return response.data;
};

// Get user by ID
export const getUserById = async (id) => {
  const response = await axios.get(`${API}/${id}`);

  return response.data;
};