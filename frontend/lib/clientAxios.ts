import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

const normalizeApiBaseUrl = () => {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081";
  const baseUrl = rawUrl.replace(/\/+$/, "");

  return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
};

const API_BASE_URL = normalizeApiBaseUrl();

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

/**
 * 🔥 추가: 로그인 없이 허용할 API
 */
const publicApis = ["/translate/cache", "/translate"];
const publicGetApis = ["/news", "/community", "/search"];

/**
 * 🔥 수정: 기존 구조를 유지하되, 전체 URL(http://...)이나 /api 접두사가 붙어 들어와도 정확히 판별하도록 보완
 */
const isPublicApi = (url?: string, method = "get") => {
  if (!url) return false;
  
  let targetPath = url;
  
  // 1. 만약 http://192.168.10.33:8081/api/community 처럼 전체 주소가 들어오면 pathname만 추출
  if (url.startsWith("http")) {
    try {
      targetPath = new URL(url).pathname;
    } catch {
      // 파싱 실패 시 원본 유지
    }
  }
  
  // 2. 앞에 백엔드 context-path인 /api가 붙어있다면 비교를 위해 제거
  if (targetPath.startsWith("/api")) {
    targetPath = targetPath.replace("/api", "");
  }

  // 3. 기존의 동일한 방식으로 순수하게 깎아낸 주소 패턴 매칭 비교
  const isPublicAlways = publicApis.some((api) => targetPath.startsWith(api));
  const isPublicGet =
    method.toLowerCase() === "get" &&
    publicGetApis.some((api) => targetPath.startsWith(api));

  return isPublicAlways || isPublicGet;
};

/**
 * 요구사항 반영: 요청하신 대로 baseURL 하드코딩 부분은 기존 작성 상태 그대로 유지합니다.
 */
const clientAxios = axios.create({
  baseURL: "http://localhost:8081/api", // 원본 유지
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
    const requestMethod = originalRequest?.method ?? "get";

    const canRefresh =
      typeof window !== "undefined" &&
      status === 401 &&
      !!originalRequest &&
      !originalRequest._retry &&
      !requestUrl.includes("/auth/login") &&
      !requestUrl.includes("/auth/refresh") &&
      !isPublicApi(requestUrl, requestMethod); // 🔥 원본 로직 유지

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
      const status = error.response.status;
      const isLoginRequest = requestUrl.includes("/auth/login");

      /**
       * 🔥 추가 핵심: public API는 401/403도 성공처럼 처리 (기존 구조 완전 유지)
       */
      if (isPublicApi(requestUrl, requestMethod) && (status === 401 || status === 403)) {
        return Promise.resolve({
          data: null,
          status: 200,
          statusText: "OK",
          headers: {},
          config: originalRequest!,
        } as AxiosResponse<null>);
      }

      if (isLoginRequest && status === 401) {
        return Promise.reject(new Error("아이디 또는 비밀번호가 일치하지 않습니다."));
      }

      if (isLoginRequest && status === 404) {
        return Promise.reject(new Error("존재하지 않는 아이디입니다."));
      }

      const message =
        error.response.data?.message ||
        "서버 요청 처리 중 오류가 발생했습니다.";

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
