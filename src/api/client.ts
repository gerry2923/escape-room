import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { getToken } from '../services';

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL as string;
const REQUEST_TIMEOUT = 5000;

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getToken();

      if (token) {
        config.headers.set('X-Token', token);
      }

      return config;
    }
  );

  return api;
};
