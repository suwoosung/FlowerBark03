import { AxiosRequestConfig } from "axios";
import { serverAxios } from "./serverAxios";

export const serverFetch = async (endpoint: string, options: RequestInit = {}) => {
  const config: AxiosRequestConfig = {
    url: endpoint.replace(/^\/api/, ""),
    method: options.method,
    headers: options.headers as AxiosRequestConfig["headers"],
    data: options.body,
  };

  const { data } = await serverAxios.request(config);
  return data;
};
