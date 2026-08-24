import axios from "axios";
import { API_URL, BASE_URL } from "../constants/app-urls";
import { ECommerce_Auth_Token } from "../constants/storageNames";
import toast from "react-hot-toast";

export const apiClient = axios.create({
  baseURL: API_URL,
});
export const baseClient = axios.create({
  baseURL: BASE_URL,
});

apiClient.interceptors.request.use(
  (config) => {
    console.log("configggggg", config);
    const token = localStorage.getItem(ECommerce_Auth_Token);
    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    }
    if (!(config.data instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
    }
    // config.headers["Logic hub-content"] = "Welcome to logichub";
    return config;
  },
  (error) => {
    return Promise.reject("Something is wrong on client");
  },
);

apiClient.interceptors.response.use(
  (response) => response,
  (err) => {
    console.log("axiosssss", err.response);
    if (err.response?.data?.error && err.response.status == 401) {
      toast.error(err.response.data.error);
    } 
    else if (err.response?.data?.error && err.response.status == 403) {
      toast.error(err.response.data.error);
    } 
    else if (err.response?.data?.error && err.response.status >= 500) {
      toast.error("Server error", err.response.data.error);
    }
    return Promise.reject(err);
  },
);
