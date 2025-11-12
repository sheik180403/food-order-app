import axios from "axios";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const API = axios.create({
  baseURL: `${BASE_URL}orders`,
  withCredentials: true,
});

export const getOrdersStats = async () => {
  try {
    const response = await API.get("/stats");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllOrders = async (page, status) => {
  try {
    // console.log(page, status);
    const res = await API.get(`/getAllorders?page=${page}&status=${status}`);
    return res;
  } catch (error) {
    throw error;
  }
};

export const searchOrders = async (query) => {
  try {
    const res = await API.get(`/searchOrder?query=${query}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
