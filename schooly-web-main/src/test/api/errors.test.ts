import { describe, it, expect } from 'vitest';
import { ApiError, normalizeError, httpStatusToType } from '../../lib/api/errors';

describe('ApiError', () => {
    it('constructs with correct properties', () => {
        const err = new ApiError({ code: 404, message: 'Not found', type: 'NOT_FOUND' });
        expect(err.code).toBe(404);
        expect(err.type).toBe('NOT_FOUND');
        expect(err.message).toBe('Not found');
        expect(err.name).toBe('ApiError');
    });

    it('isUserFacing is true for VALIDATION and CONFLICT', () => {
        expect(new ApiError({ code: 400, message: '', type: 'VALIDATION' }).isUserFacing).toBe(true);
        expect(new ApiError({ code: 409, message: '', type: 'CONFLICT' }).isUserFacing).toBe(true);
    });

    it('isAuthError is true for AUTH and FORBIDDEN', () => {
        expect(new ApiError({ code: 401, message: '', type: 'AUTH' }).isAuthError).toBe(true);
        expect(new ApiError({ code: 403, message: '', type: 'FORBIDDEN' }).isAuthError).toBe(true);
    });
});

describe('normalizeError', () => {
    it('passes through existing ApiError instances', () => {
        const original = new ApiError({ code: 500, message: 'Server', type: 'SERVER' });
        expect(normalizeError(original)).toBe(original);
    });

    it('wraps TypeError (network failure) as NETWORK type', () => {
        const err = normalizeError(new TypeError('Failed to fetch'));
        expect(err.type).toBe('NETWORK');
        expect(err.code).toBe(0);
    });

    it('wraps generic Error as SERVER type', () => {
        const err = normalizeError(new Error('Something broke'));
        expect(err.type).toBe('SERVER');
        expect(err.message).toBe('Something broke');
    });

    it('handles unknown thrown values', () => {
        const err = normalizeError('a string error');
        expect(err.type).toBe('SERVER');
    });
});

describe('httpStatusToType', () => {
    it.each([
        [400, 'VALIDATION'],
        [401, 'AUTH'],
        [403, 'FORBIDDEN'],
        [404, 'NOT_FOUND'],
        [409, 'CONFLICT'],
        [500, 'SERVER'],
        [503, 'SERVER'],
    ])('maps HTTP %i to error type %s', (status, expected) => {
        expect(httpStatusToType(status)).toBe(expected);
    });
});
