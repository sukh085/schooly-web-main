import { describe, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import { apiClient } from '../../lib/api/client';

describe('apiClient envelope handling', () => {
    it('unwraps success envelope and exposes pagination', async () => {
        server.use(
            http.get('*/api/test/paginated', () =>
                HttpResponse.json({
                    status: 'success',
                    data: [{ id: 1 }],
                    message: 'OK',
                    pagination: { page: 0, size: 1, total: 1 },
                }),
            ),
        );

        const result = await apiClient.get<Array<{ id: number }>>('/api/test/paginated');
        expect(result.data[0].id).toBe(1);
        expect(result.pagination).toMatchObject({ page: 0, size: 1, total: 1 });
    });

    it('throws normalized error when envelope status is error', async () => {
        server.use(
            http.get('*/api/test/error', () =>
                HttpResponse.json({
                    status: 'error',
                    data: null,
                    message: 'Validation failed',
                    pagination: null,
                }, { status: 400 }),
            ),
        );

        await expect(apiClient.get('/api/test/error')).rejects.toMatchObject({
            type: 'VALIDATION',
            message: 'Validation failed',
        });
    });
});

