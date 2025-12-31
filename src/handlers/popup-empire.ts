import { ErrorCode, McpError } from "@modelcontextprotocol/sdk/types.js";
import { PopupEmpireClient } from '../services/popup-empire.js';
import { PopupEmpireConfig } from '../types/index.js';
import { validateRequired } from '../utils/index.js';

interface PopupEmpireRequestArgs {
  path: string;
  query?: Record<string, any>;
}

interface PopupEmpireSendArgs {
  path: string;
  payload?: any;
  method?: 'POST' | 'PUT' | 'PATCH';
}

export class PopupEmpireHandlers {
  private client: PopupEmpireClient;

  constructor(config: PopupEmpireConfig) {
    this.client = new PopupEmpireClient(config);
  }

  private ensureConfigured(): void {
    if (!this.client.hasApiKey()) {
      throw new McpError(
        ErrorCode.InvalidRequest,
        'PopupEmpire API key is not configured. Set POPUP_EMPIRE_API_KEY to enable PopupEmpire tools.'
      );
    }
  }

  async getRequest(args: PopupEmpireRequestArgs): Promise<any> {
    validateRequired(args as Record<string, any>, ['path']);
    this.ensureConfigured();

    return this.client.get(args.path, args.query);
  }

  async sendRequest(args: PopupEmpireSendArgs): Promise<any> {
    validateRequired(args as Record<string, any>, ['path']);
    this.ensureConfigured();

    const method = args.method ?? 'POST';
    const allowedMethods: PopupEmpireSendArgs['method'][] = ['POST', 'PUT', 'PATCH'];

    if (!allowedMethods.includes(method)) {
      throw new McpError(
        ErrorCode.InvalidParams,
        `Invalid method: ${method}. Use one of ${allowedMethods.join(', ')}`
      );
    }

    return this.client.send(args.path, args.payload, method);
  }
}
