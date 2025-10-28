import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8080/api", // 🔥 URL backend Spring Boot
    headers: {
        "Content-Type": "application/json",
    },
});

// Nếu bạn có token JWT -> tự động thêm vào header
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosInstance