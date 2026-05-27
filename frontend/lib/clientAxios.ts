import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const normalizeApiBaseUrl = () => {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081";
  return rawUrl.replace(/\/+$/, "");
};

const API_BASE_URL = normalizeApiBaseUrl();

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const publicApis = ["/translate/cache", "/translate"];
const publicGetApis = ["/news", "/community", "/search"];

const isPublicApi = (url?: string, method = "get") => {
  if (!url) return false;

  let targetPath = url;

  if (url.startsWith("http")) {
    try {
      targetPath = new URL(url).pathname;
    } catch {
      // 파싱 실패 시 원본 유지
    }
  }

  targetPath = targetPath.replace(/^\/api/, "");

  const isPublicAlways = publicApis.some((api) => targetPath.startsWith(api));
  const isPublicGet =
    method.toLowerCase() === "get" &&
    publicGetApis.some((api) => targetPath.startsWith(api));

  return isPublicAlways || isPublicGet;
};

const clientAxios = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

// ✅ 요청 인터셉터 추가 — 토큰 자동 첨부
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

clientAxios.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string }>) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url ?? "";
    const requestMethod = originalRequest?.method ?? "get";

    // 🌟 [추가] 초기 유저 상태를 확인하는 /auth/me는 토큰이 없는 비로그인 상태일 때 
    // 리프레시나 로그인 페이지 리다이렉트를 태우지 않고, 원본 에러를 그대로 reject 하여 
    // UserInfoInitializer의 catch 블록에서 안전하게 처리하도록 방어합니다.
    if (requestUrl.includes("/auth/me") && status === 401) {
      return Promise.reject(error);
    }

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
        await axios.post(`${API_BASE_URL}/api/auth/refresh`, undefined, {
          withCredentials: true,
          headers: { Accept: "application/json" },
        });

        return clientAxios(originalRequest);
      } catch {
        if (
          typeof window !== "undefined" &&
          !window.location.pathname.includes("/login")
        ) {
          window.location.href = "/login";
        }
        return Promise.reject(new Error("로그인이 필요합니다."));
      }
    }

    if (error.response) {
      const status = error.response.status;
      const isLoginRequest = requestUrl.includes("/auth/login");

      if (isPublicApi(requestUrl, requestMethod) && (status === 401 || status === 403)) {
        return Promise.reject(new Error("인증이 필요합니다."));
      }

      if (isLoginRequest && status === 401) {
        return Promise.reject(new Error("아이디 또는 비밀번호가 일치하지 않습니다."));
      }

      if (isLoginRequest && status === 404) {
        return Promise.reject(new Error("존재하지 않는 아이디입니다."));
      }

      const message =
        error.response.data?.message ?? "서버 요청 처리 중 오류가 발생했습니다.";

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