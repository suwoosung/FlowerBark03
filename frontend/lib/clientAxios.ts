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
  baseURL: "http://localhost:8081/api",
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
      return Promise.reject(new Error(message));
    }

    if (error.request) {
      return Promise.reject(new Error("서버에 연결할 수 없습니다."));
    }

    return Promise.reject(error);
  }
);

export { API_BASE_URL };
export default clientAxios;
