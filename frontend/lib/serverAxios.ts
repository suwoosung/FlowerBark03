import axios, { AxiosResponse } from "axios";
import { NextResponse } from "next/server";

const normalizeApiBaseUrl = () => {
  const rawUrl =
    process.env.BACKEND_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:8081/api";
  const baseUrl = rawUrl.replace(/\/+$/, "");

  return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
};

const serverAxios = axios.create({
  baseURL: normalizeApiBaseUrl(),
  withCredentials: true,
  validateStatus: () => true,
  headers: {
    Accept: "application/json",
  },
});

export const cookieHeader = (req: Request) => req.headers.get("cookie") ?? "";

export const jsonResponse = <T>(response: AxiosResponse<T>) => {
  const nextResponse = NextResponse.json(response.data, {
    status: response.status,
  });
  const setCookie = response.headers["set-cookie"];

  if (Array.isArray(setCookie)) {
    setCookie.forEach((cookie) => {
      nextResponse.headers.append("set-cookie", cookie);
    });
  } else if (setCookie) {
    nextResponse.headers.append("set-cookie", setCookie);
  }

  return nextResponse;
};

export default serverAxios;
