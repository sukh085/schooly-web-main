import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from './App.tsx';
import './index.css';

// ─── TanStack Query Client ────────────────────────────────────────────────────

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Don't refetch on window focus in dev to avoid noise
            refetchOnWindowFocus: import.meta.env.PROD,
            // Surface errors to error boundaries rather than silently swallowing
            throwOnError: false,
            retry: (failureCount, error) => {
                // Never retry auth/not-found errors — they won't resolve
                const status = (error as { code?: number })?.code;
                if (status === 401 || status === 403 || status === 404) return false;
                return failureCount < 2;
            },
        },
        mutations: {
            throwOnError: false,
        },
    },
});

// ─── MSW Mock API Boot ────────────────────────────────────────────────────────

const USE_MOCK = import.meta.env.VITE_USE_MOCK_API === 'true';

async function enableMocking(): Promise<void> {
    if (!USE_MOCK) return;

    // Dynamically import MSW to keep it out of production bundle
    const { worker } = await import('./mocks/browser');
    await worker.start({
        onUnhandledRequest: 'bypass', // Don't warn for non-API requests (assets, fonts)
        serviceWorker: {
            url: '/mockServiceWorker.js',
        },
    });

    console.info('[MSW] 🔶 Mock API active — set VITE_USE_MOCK_API=false to use real backend');
}

// ─── Bootstrap ────────────────────────────────────────────────────────────────

enableMocking().then(() => {
    ReactDOM.createRoot(document.getElementById('root')!).render(
        <React.StrictMode>
            <QueryClientProvider client={queryClient}>
                <App />
                {import.meta.env.DEV && (
                    <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
                )}
            </QueryClientProvider>
        </React.StrictMode>,
    );
});
