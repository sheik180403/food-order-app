import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/orders",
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
