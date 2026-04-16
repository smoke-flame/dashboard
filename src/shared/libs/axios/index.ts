import axios, { type AxiosRequestHeaders } from 'axios';
import { config } from "@shared/constants/config.ts";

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
        console.log(errorResponse)

		return await Promise.reject(error);
	},
);

export default axiosInstance;
