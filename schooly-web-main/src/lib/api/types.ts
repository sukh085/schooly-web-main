// ─── Envelope & Pagination ───────────────────────────────────────────────────

export interface PaginationMeta {
    page: number;
    size: number;
    total: number;
    totalPages?: number;
}

export interface ApiEnvelope<T = unknown> {
    status: 'success' | 'error';
    data: T;
    message: string;
    pagination: PaginationMeta | null;
}

// ─── Domain Error ─────────────────────────────────────────────────────────────

export interface ApiErrorDetails {
    field?: string;
    reason?: string;
}

export interface NormalizedError {
    code: number; // HTTP status
    message: string;
    details?: ApiErrorDetails[];
    type: 'VALIDATION' | 'AUTH' | 'FORBIDDEN' | 'NOT_FOUND' | 'CONFLICT' | 'SERVER' | 'NETWORK' | 'PARSE';
}

// ─── Request helpers ──────────────────────────────────────────────────────────

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions {
    signal?: AbortSignal;
    params?: Record<string, string | number | boolean | undefined | null>;
}
