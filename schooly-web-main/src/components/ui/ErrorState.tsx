import { Icon } from './Icon';
import { Button } from './Button';
import type { ApiError } from '../../lib/api/errors';

interface ErrorStateProps {
    error?: ApiError | Error | null;
    title?: string;
    onRetry?: () => void;
    className?: string;
}

export function ErrorState({ error, title, onRetry, className }: ErrorStateProps) {
    const isAuth = (error as ApiError)?.isAuthError;
    const isNotFound = (error as ApiError)?.type === 'NOT_FOUND';
    const isNetwork = (error as ApiError)?.type === 'NETWORK';

    const icon = isAuth ? 'lock' : isNotFound ? 'search_off' : isNetwork ? 'wifi_off' : 'error_outline';
    const heading = title ?? (isAuth ? 'Access Denied' : isNotFound ? 'Not Found' : isNetwork ? 'No Connection' : 'Something went wrong');
    const message = error?.message ?? 'An unexpected error occurred. Please try again.';

    return (
        <div className={`flex flex-col items-center justify-center py-20 text-center gap-4 ${className ?? ''}`}>
            <div className="w-16 h-16 rounded-2xl bg-error/10 text-error flex items-center justify-center">
                <Icon name={icon} className="text-3xl" />
            </div>
            <h3 className="text-lg font-black font-headline text-on-surface">{heading}</h3>
            <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">{message}</p>
            {onRetry && !isAuth && (
                <Button variant="surface" icon="refresh" onClick={onRetry} className="mt-2">
                    Try Again
                </Button>
            )}
        </div>
    );
}

interface EmptyStateProps {
    icon?: string;
    title?: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}

export function EmptyState({ icon = 'inbox', title = 'Nothing here yet', description, action, className }: EmptyStateProps) {
    return (
        <div className={`flex flex-col items-center justify-center py-16 text-center gap-4 ${className ?? ''}`}>
            <div className="w-16 h-16 rounded-2xl bg-surface-container text-on-surface-variant flex items-center justify-center">
                <Icon name={icon} className="text-3xl" />
            </div>
            <h3 className="text-lg font-black font-headline text-on-surface">{title}</h3>
            {description && <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">{description}</p>}
            {action}
        </div>
    );
}
