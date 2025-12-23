import axios from "axios";
import api from "../services/api";

export const registerUser = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error.response ? error.response.data : new Error("Server error");
  }
};

export const loginUser = async (userData) => {
  try {
    const response = await api.post("/auth/login", userData);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error.response ? error.response.data : new Error("Server error");
  }
};
