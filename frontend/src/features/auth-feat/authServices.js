import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
  withCredentials: true,
});

export const login = async (userDoc) => {
  try {
    const response = await API.post("/login", userDoc);
    return response.data;
  } catch (err) {
    let error = new Error(err.response?.data?.message || "Something failed ");
    if (err.response?.data?.data) {
      error.message = err.response?.data?.data[0].message;
    }
    throw error;
  }
};

// get the details about the expiry(otp)
export const getExpiredTime = async (userDetails) => {
  try {
    const response = await API.post("/getExpired", userDetails);
    const data = response.data;
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.message || "otp details cannot access");
  }
};
