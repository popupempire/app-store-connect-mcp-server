import { ErrorCode, McpError } from "@modelcontextprotocol/sdk/types.js";
import { PopupEmpireClient } from '../services/popup-empire.js';
import { validateRequired } from '../utils/index.js';
export class PopupEmpireHandlers {
    client;
    constructor(config) {
        this.client = new PopupEmpireClient(config);
    }
    ensureConfigured() {
        if (!this.client.hasApiKey()) {
            throw new McpError(ErrorCode.InvalidRequest, 'PopupEmpire API key is not configured. Set POPUP_EMPIRE_API_KEY to enable PopupEmpire tools.');
        }
    }
    async getRequest(args) {
        validateRequired(args, ['path']);
        this.ensureConfigured();
        return this.client.get(args.path, args.query);
    }
    async sendRequest(args) {
        validateRequired(args, ['path']);
        this.ensureConfigured();
        const method = args.method ?? 'POST';
        const allowedMethods = ['POST', 'PUT', 'PATCH'];
        if (!allowedMethods.includes(method)) {
            throw new McpError(ErrorCode.InvalidParams, `Invalid method: ${method}. Use one of ${allowedMethods.join(', ')}`);
        }
        return this.client.send(args.path, args.payload, method);
    }
}
