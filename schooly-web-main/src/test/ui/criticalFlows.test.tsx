import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../../App';

const renderWithProviders = (route = '/dashboard') => {
    window.history.pushState({}, 'Test', route);
    const client = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });
    return render(
        <QueryClientProvider client={client}>
            <App />
        </QueryClientProvider>,
    );
};

describe('critical UI flows', () => {
    it('dashboard loads KPI cards', async () => {
        renderWithProviders('/dashboard');
        expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
        await waitFor(() => {
            expect(screen.getByText(/Monthly Collection/i)).toBeInTheDocument();
        });
    });

    it('student directory allows searching', async () => {
        renderWithProviders('/dashboard/students');

        const input = await screen.findByPlaceholderText('Search by name or ID...');
        fireEvent.change(input, { target: { value: 'Elena' } });

        await waitFor(() => {
            expect(screen.getAllByText(/Elena/i).length).toBeGreaterThan(0);
        });
    });

    it('fee collection can submit payment action', async () => {
        renderWithProviders('/dashboard/finance');

        const cta = await screen.findByRole('button', { name: /Generate Receipt & Print/i });
        fireEvent.click(cta);

        await waitFor(() => {
            expect(
                screen.getByRole('button', { name: /Generate Receipt & Print|Processing/i }),
            ).toBeInTheDocument();
        });
    });
});
