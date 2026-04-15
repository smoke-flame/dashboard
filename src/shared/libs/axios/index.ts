import axios, { type AxiosRequestHeaders } from 'axios';

const axiosInstance = axios.create({
	baseURL: process.env.REACT_APP_BACKEND_URL,
});


axiosInstance.interceptors.request.use(
	config => {
		if (!config.headers) {
			// eslint-disable-next-line
			config.headers = {} as AxiosRequestHeaders;
		}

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
