import axios from 'axios';
export class PopupEmpireClient {
    axiosInstance;
    apiKey;
    constructor(config) {
        this.apiKey = config.apiKey;
        this.axiosInstance = axios.create({
            baseURL: config.baseUrl || 'https://popupempire.wtf/api',
            timeout: 15000,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
    hasApiKey() {
        return Boolean(this.apiKey);
    }
    async request({ path, method, params, data }) {
        const response = await this.axiosInstance.request({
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
    async get(path, params) {
        return this.request({ path, method: 'GET', params });
    }
    async send(path, data, method = 'POST') {
        return this.request({ path, method, data });
    }
}
