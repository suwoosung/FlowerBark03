import axios, { InternalAxiosRequestConfig } from 'axios';

const clientAxios = axios.create({
  baseURL: '/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// config 매개변수에 InternalAxiosRequestConfig 타입을 명시합니다.
clientAxios.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    
    // config.headers가 존재할 때만 Authorization 설정
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default clientAxios;