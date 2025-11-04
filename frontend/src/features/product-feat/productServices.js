import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/Products",
  withCredentials: true,
});


export const getProductStats = async () => {
  try {
    const response = await API.get("/stats"); 
    return response.data;}
    catch(err) {
    let error = new Error(err.response?.data?.message || "Something failed ");      
    }
}