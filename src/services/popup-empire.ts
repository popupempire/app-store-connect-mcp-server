import axios, { AxiosInstance } from 'axios';
import { PopupEmpireConfig } from '../types/index.js';

interface PopupEmpireRequestOptions {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  params?: Record<string, any>;
  data?: any;
}

export class PopupEmpireClient {
  private axiosInstance: AxiosInstance;
  private apiKey?: string;

  constructor(config: PopupEmpireConfig) {
    this.apiKey = config.apiKey;

    this.axiosInstance = axios.create({
      baseURL: config.baseUrl || 'https://popupempire.wtf/api',
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  hasApiKey(): boolean {
    return Boolean(this.apiKey);
  }

  async request<T = any>({ path, method, params, data }: PopupEmpireRequestOptions): Promise<T> {
    const response = await this.axiosInstance.request<T>({
      url: path,
      method,
      params,
      data,
      headers: this.apiKey
        ? {
            Authorization: `Bearer ${this.apiKey}`,
          }
        : undefined,
    });

    return response.data;
  }

  async get<T = any>(path: string, params?: Record<string, any>): Promise<T> {
    return this.request<T>({ path, method: 'GET', params });
  }

  async send<T = any>(path: string, data?: any, method: 'POST' | 'PUT' | 'PATCH' = 'POST'): Promise<T> {
    return this.request<T>({ path, method, data });
  }
}
