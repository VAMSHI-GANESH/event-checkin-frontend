// src/services/apiServices.js

// Using Vite's environment variables to handle different URLs for dev and prod
const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";

// Handles API responses and throws errors for failed requests
const handleResponse = async (response) => {
  if (response.ok) {
    return await response.json();
  }

  const errorData = await response.json();
  const errorMessage = errorData.message || "Something went wrong";
  throw new Error(errorMessage);
};

// --- User Registration ---
export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/api/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
};

// --- Get All Users ---
export const getAllUsers = async () => {
  const response = await fetch(`${API_URL}/api/users`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
  });
  return handleResponse(response);
};

// --- Get User By ID ---
export const getUserById = async (id) => {
  const response = await fetch(`${API_URL}/api/users/${id}`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
  });
  return handleResponse(response);
};

// --- Check-in User ---
export const checkInUser = async (id) => {
  const response = await fetch(`${API_URL}/api/users/${id}/checkin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    // Remove the `body` property since your backend
    // expects the ID in the URL, not the body.
  });
  return handleResponse(response);
};

// --- Get Statistics ---
export const getStats = async () => {
  const response = await fetch(`${API_URL}/api/stats`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
  });
  return handleResponse(response);
};