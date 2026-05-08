import type { NormalizedError } from './types';

export class ApiError extends Error {
    readonly code: number;
    readonly type: NormalizedError['type'];
    readonly details?: NormalizedError['details'];

    constructor(normalized: NormalizedError) {
        super(normalized.message);
        this.name = 'ApiError';
        this.code = normalized.code;
        this.type = normalized.type;
        this.details = normalized.details;
    }

    /** True for errors the user can act on (validation, conflict) */
    get isUserFacing(): boolean {
        return this.type === 'VALIDATION' || this.type === 'CONFLICT' || this.type === 'NOT_FOUND';
    }

    /** True for auth errors that should redirect to login */
    get isAuthError(): boolean {
        return this.type === 'AUTH' || this.type === 'FORBIDDEN';
    }
}

/**
 * Normalizes any thrown value into a typed NormalizedError, then wraps in ApiError.
 */
export function normalizeError(err: unknown): ApiError {
    // Already normalized
    if (err instanceof ApiError) return err;

    // Network / fetch failure (no response)
    if (err instanceof TypeError) {
        return new ApiError({ code: 0, message: 'Network error — please check your connection.', type: 'NETWORK' });
    }

    // Generic error
    if (err instanceof Error) {
        return new ApiError({ code: 0, message: err.message, type: 'SERVER' });
    }

    return new ApiError({ code: 0, message: 'An unexpected error occurred.', type: 'SERVER' });
}

/**
 * Map HTTP status codes to typed error categories.
 */
export function httpStatusToType(status: number): NormalizedError['type'] {
    if (status === 400) return 'VALIDATION';
    if (status === 401) return 'AUTH';
    if (status === 403) return 'FORBIDDEN';
    if (status === 404) return 'NOT_FOUND';
    if (status === 409) return 'CONFLICT';
    if (status >= 500) return 'SERVER';
    return 'SERVER';
}
