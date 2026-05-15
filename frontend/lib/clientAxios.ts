<<<<<<< HEAD
import axios from 'axios';

const clientAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터: 공통 헤더 처리
clientAxios.interceptors.request.use(
  (config) => {
     if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 응답 인터셉터: 공통 에러 처리
clientAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // 서버가 응답한 에러 (4xx, 5xx)
      const { status, data } = error.response;
      const message = data?.message || '서버 오류가 발생했습니다.';

      if (status === 401) {
        // 필요시 로그인 페이지 리다이렉트
        // window.location.href = '/login';
      }

=======
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const normalizeApiBaseUrl = () => {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081";
  const baseUrl = rawUrl.replace(/\/+$/, "");

  return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
};

const API_BASE_URL = normalizeApiBaseUrl();

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const clientAxios = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

clientAxios.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string }>) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url ?? "";
    const canRefresh =
      typeof window !== "undefined" &&
      status === 401 &&
      !!originalRequest &&
      !originalRequest._retry &&
      !requestUrl.includes("/auth/login") &&
      !requestUrl.includes("/auth/refresh");

    if (canRefresh) {
      originalRequest._retry = true;

      try {
        await axios.post(`${API_BASE_URL}/auth/refresh`, undefined, {
          withCredentials: true,
          headers: { Accept: "application/json" },
        });

        return clientAxios(originalRequest);
      } catch {
        return Promise.reject(new Error("로그인이 필요합니다."));
      }
    }

    if (error.response) {
      const message =
        error.response.data?.message || "서버 요청 처리 중 오류가 발생했습니다.";
>>>>>>> origin/hmh
      return Promise.reject(new Error(message));
    }

    if (error.request) {
<<<<<<< HEAD
      // 요청은 보냈으나 응답 없음
      return Promise.reject(new Error('서버에 연결할 수 없습니다.'));
=======
      return Promise.reject(new Error("서버에 연결할 수 없습니다."));
>>>>>>> origin/hmh
    }

    return Promise.reject(error);
  }
);

<<<<<<< HEAD
export default clientAxios;
=======
export { API_BASE_URL };
export default clientAxios;
>>>>>>> origin/hmh
