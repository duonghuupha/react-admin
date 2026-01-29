import axios from "axios";
import API_CONFIG from "../config/api.config";

const axiosInstance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000,
});

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
},
(error) => {
    return Promise.reject(error);
});

axiosInstance.interceptors.response.use((response) => {
    return response;
},
(error) => {
    if(error.response){
        const{status} = error.response;
        if(status === 401){
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            if(window.location.pathname !== "/login"){
                window.location.href = "/login";
            }
        }
    }
    return Promise.reject(error);
});

export default axiosInstance;