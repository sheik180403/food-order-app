import axios from "axios";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;
const API = axios.create({
  baseURL: `${BASE_URL}auth`,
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

export const mailVerfication = async (mailDetails) => {
  try {
    const response = API.post("/verification", mailDetails);
    const data = (await response).data;
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.message);
  }
};

// check if the user is authorized or not
export const isAuth = async () => {
  try {
    const response = await API.get("/check-auth", {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    throw new Error("not authorized ");
  }
};
