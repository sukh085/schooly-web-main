import '@testing-library/jest-dom';
import { server } from '../mocks/server';
import { beforeAll, afterAll, afterEach } from 'vitest';

// Start MSW server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Reset handlers after each test (prevents test pollution)
afterEach(() => server.resetHandlers());

// Stop server when done
afterAll(() => server.close());
