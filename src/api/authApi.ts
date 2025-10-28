import axiosInstance from "./axiosInstance";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    username: string;
}

const authApi = {
    login: async (data: LoginRequest): Promise<LoginResponse> => {
        const response = await axiosInstance.post("/auth/login", data);
        return response.data;
    },
};

export default authApi;
