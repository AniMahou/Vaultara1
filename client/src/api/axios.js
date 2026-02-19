import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

console.log("Axios Base URL:", import.meta.env.VITE_API_BASE_URL); // debug

export default API;