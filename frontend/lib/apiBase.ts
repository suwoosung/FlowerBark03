const RAW = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8081/api";

const normalized = RAW.replace(/\/+$/, "");
export const API_BASE = normalized.endsWith("/api") ? normalized : `${normalized}/api`;

// BACKEND_BASE used for image absolute URLs etc. (without trailing /api)
export const BACKEND_BASE = API_BASE.replace(/\/api$/, "");

export default API_BASE;
