import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const normalizeApiBaseUrl = () => {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api";
  const baseUrl = rawUrl.replace(/\/+$/, "");
  return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
};

const API_BASE_URL = normalizeApiBaseUrl();

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const publicApis = [
  "/translate/cache",
  "/translate",
  "/auth/find-id",
  "/auth/signup",
];

const publicGetApis = ["/news", "/community", "/search"];

const isPublicApi = (url?: string, method = "get") => {
  if (!url) return false;

  let targetPath = url;

  if (url.startsWith("http")) {
    try {
      targetPath = new URL(url).pathname;
    } catch {
      // ignore
    }
  }

  targetPath = targetPath.replace(/^\/api/, "");

  const isPublicAlways = publicApis.some((api) =>
    targetPath.startsWith(api)
  );

  const isPublicGet =
    method.toLowerCase() === "get" &&
    publicGetApis.some((api) => targetPath.startsWith(api));

  return isPublicAlways || isPublicGet;
};

const clientAxios = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

// =========================
// request interceptor
// =========================
clientAxios.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("accessToken");

      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// =========================
// response interceptor
// =========================
clientAxios.interceptors.response.use(
  (response) => response,

  async (error: AxiosError<{ message?: string }>) => {
    const originalRequest =
      error.config as RetriableRequestConfig | undefined;

    const status = error.response?.status;
    const requestUrl = originalRequest?.url ?? "";
    const requestMethod = originalRequest?.method ?? "get";

    // =========================
    // auth/me 예외처리
    // =========================
    if (requestUrl.includes("/auth/me") && status === 401) {
      return Promise.reject(error);
    }

    // =========================
    // refresh token
    // =========================
    const canRefresh =
      typeof window !== "undefined" &&
      status === 401 &&
      !!originalRequest &&
      !originalRequest._retry &&
      !requestUrl.includes("/auth/login") &&
      !requestUrl.includes("/auth/refresh") &&
      !isPublicApi(requestUrl, requestMethod);

    if (canRefresh) {
      originalRequest._retry = true;

      try {
        const refreshRes = await axios.post(
          `${API_BASE_URL}/auth/refresh`,
          undefined,
          {
            withCredentials: true,
            headers: {
              Accept: "application/json",
            },
          }
        );

        // refresh 요청이 성공하면 응답의 accessToken을 localStorage에 반영합니다.
        if (typeof window !== "undefined" && refreshRes?.data?.accessToken) {
          localStorage.setItem("accessToken", refreshRes.data.accessToken);
        }

        return clientAxios(originalRequest);

      } catch {
        if (
          typeof window !== "undefined" &&
          !window.location.pathname.includes("/login")
        ) {
          window.location.href = "/login";
        }

        return Promise.reject(
          new Error("로그인이 필요합니다.")
        );
      }
    }

    // =========================
    // response error handling
    // =========================
    if (error.response) {
      const status = error.response.status;

      const isLoginRequest =
        requestUrl.includes("/auth/login");

      // public API는 원본 error 유지
      if (
        isPublicApi(requestUrl, requestMethod) &&
        [401, 403, 404, 409].includes(status)
      ) {
        return Promise.reject(error);
      }

      // login custom message
      if (isLoginRequest && status === 401) {
        error.message =
          "아이디 또는 비밀번호가 일치하지 않습니다.";

        return Promise.reject(error);
      }

      if (isLoginRequest && status === 404) {
        error.message =
          "존재하지 않는 아이디입니다.";

        return Promise.reject(error);
      }

      return Promise.reject(error);
    }

    // =========================
    // network error
    // =========================
    if (error.request) {
      return Promise.reject(
        new Error("서버에 연결할 수 없습니다.")
      );
    }

    return Promise.reject(error);
  }
);

export { API_BASE_URL };

export default clientAxios;

