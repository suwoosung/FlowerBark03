import axios, { AxiosResponse } from "axios";
import { NextResponse } from "next/server";
import { API_BASE as SERVER_API_BASE } from "@/lib/apiBase";

const serverAxios = axios.create({
  baseURL: SERVER_API_BASE,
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
