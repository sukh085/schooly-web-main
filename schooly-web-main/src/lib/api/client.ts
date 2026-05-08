import type { ApiEnvelope, PaginationMeta, RequestOptions } from './types';
import { ApiError, httpStatusToType, normalizeError } from './errors';

// ─── Config ───────────────────────────────────────────────────────────────────

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8080';
const IS_DEV = (import.meta.env.VITE_APP_ENV as string | undefined) === 'development' ||
    import.meta.env.DEV;

// ─── Token management ─────────────────────────────────────────────────────────

function getToken(): string | null {
    return localStorage.getItem('auth_token');
}

// ─── Query string builder ─────────────────────────────────────────────────────

function buildUrl(path: string, params?: RequestOptions['params']): string {
    const base = `${BASE_URL}${path}`;
    if (!params) return base;
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
        if (v != null && v !== '') sp.set(k, String(v));
    }
    const qs = sp.toString();
    return qs ? `${base}?${qs}` : base;
}

// ─── Dev logger ───────────────────────────────────────────────────────────────

function logRequest(method: string, url: string, body?: unknown) {
    if (!IS_DEV) return;
    console.group(`[API] → ${method} ${url}`);
    if (body) console.log('body:', body);
    console.groupEnd();
}

function logResponse(method: string, url: string, status: number, data: unknown) {
    if (!IS_DEV) return;
    const color = status >= 400 ? 'color:red' : 'color:green';
    console.group(`[API] ← ${method} ${url} %c${status}`, color);
    console.log('data:', data);
    console.groupEnd();
}

// ─── Safe GET retry ───────────────────────────────────────────────────────────

async function fetchWithRetry(
    input: RequestInfo,
    init: RequestInit,
    retries = 2,
    delay = 500,
): Promise<Response> {
    try {
        return await fetch(input, init);
    } catch (err) {
        if (retries <= 0) throw err;
        await new Promise(r => setTimeout(r, delay));
        return fetchWithRetry(input, init, retries - 1, delay * 2);
    }
}

// ─── Core request ─────────────────────────────────────────────────────────────

interface CoreRequestOptions<B = unknown> extends RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: B;
    retry?: boolean;
}

export interface ApiResult<T> {
    data: T;
    pagination: PaginationMeta | null;
    message: string;
}

async function request<TData, TBody = unknown>(
    path: string,
    opts: CoreRequestOptions<TBody> = {},
): Promise<ApiResult<TData>> {
    const { method = 'GET', body, signal, params, retry = method === 'GET' } = opts;

    const url = buildUrl(path, params);
    const token = getToken();

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const init: RequestInit = { method, headers, signal };
    if (body != null) init.body = JSON.stringify(body);

    logRequest(method, url, body);

    let response: Response;
    try {
        response = retry
            ? await fetchWithRetry(url, init)
            : await fetch(url, init);
    } catch (err) {
        throw normalizeError(err);
    }

    // Parse body safely
    let envelope: ApiEnvelope<TData> | undefined;
    try {
        envelope = await response.json() as ApiEnvelope<TData>;
    } catch {
        logResponse(method, url, response.status, null);
        throw new ApiError({
            code: response.status,
            message: 'Invalid JSON response from server.',
            type: 'PARSE',
        });
    }

    logResponse(method, url, response.status, envelope);

    // Envelope status check
    if (!response.ok || envelope.status !== 'success') {
        throw new ApiError({
            code: response.status,
            message: envelope?.message ?? 'Request failed.',
            type: httpStatusToType(response.status),
        });
    }

    return {
        data: envelope.data,
        pagination: envelope.pagination ?? null,
        message: envelope.message,
    };
}

// ─── Public API ───────────────────────────────────────────────────────────────

export const apiClient = {
    get<T>(path: string, opts?: RequestOptions): Promise<ApiResult<T>> {
        return request<T>(path, { ...opts, method: 'GET', retry: true });
    },

    post<T, B = unknown>(path: string, body: B, opts?: RequestOptions): Promise<ApiResult<T>> {
        return request<T, B>(path, { ...opts, method: 'POST', body, retry: false });
    },

    put<T, B = unknown>(path: string, body: B, opts?: RequestOptions): Promise<ApiResult<T>> {
        return request<T, B>(path, { ...opts, method: 'PUT', body, retry: false });
    },

    patch<T, B = unknown>(path: string, body: B, opts?: RequestOptions): Promise<ApiResult<T>> {
        return request<T, B>(path, { ...opts, method: 'PATCH', body, retry: false });
    },

    delete<T>(path: string, opts?: RequestOptions): Promise<ApiResult<T>> {
        return request<T>(path, { ...opts, method: 'DELETE', retry: false });
    },
};
