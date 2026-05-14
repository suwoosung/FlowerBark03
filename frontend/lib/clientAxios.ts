import axios, { InternalAxiosRequestConfig } from 'axios';

const clientAxios = axios.create({
  baseURL: 'http://localhost:8081/api',
  withCredentials: true
});



export default clientAxios;