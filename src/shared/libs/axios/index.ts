import axios, { type AxiosRequestHeaders } from 'axios';
import { config } from "@shared/constants/config.ts";
import { toast } from "react-toastify";

const axiosInstance = axios.create({
	baseURL: config.apiUrl,
});


axiosInstance.interceptors.request.use(
	config => {
		if (!config.headers) {
			// eslint-disable-next-line
			config.headers = {} as AxiosRequestHeaders;
		}
        config.headers.Accept = 'application/json';
        config.headers.Authorization = `Bearer ${config.apiKey}`;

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
