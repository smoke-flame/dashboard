import axios, { type AxiosRequestHeaders } from 'axios';
import { config as appConfig } from "@shared/constants/config.ts";
import { toast } from "react-toastify";

const axiosInstance = axios.create({
    baseURL: appConfig.apiUrl,
});


axiosInstance.interceptors.request.use(
    config => {
        if (!config.headers) {
            config.headers = {} as AxiosRequestHeaders;
        }
        config.headers.Accept = 'application/json';
        config.headers.Authorization = `Bearer ${appConfig.apiKey}`;

        return config;
    },
    async error => {
        return await Promise.reject(error);
    },
);

axiosInstance.interceptors.response.use(
    response => response,
    async error => {

        const errorResponse: Error = error.response.data;
        toast.error(errorResponse.message, {
            position: 'top-right',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: 0,
            theme: 'light',
        });

        return await Promise.reject(error);
    },
);

export default axiosInstance;
