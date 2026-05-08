import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'primary' | 'secondary' | 'tertiary' | 'error' | 'surface' | 'success';
}

export function Badge({
    className,
    variant = 'primary',
    children,
    ...props
}: BadgeProps) {
    const variants = {
        primary: "bg-primary-fixed text-on-primary-fixed-variant",
        secondary: "bg-secondary-fixed text-on-secondary-fixed-variant",
        tertiary: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
        error: "bg-error-container text-on-error-container",
        surface: "bg-surface-container-low text-on-surface-variant",
        success: "bg-on-tertiary-container text-tertiary"
    };

    return (
        <span
            className={cn(
                "px-3 py-1 text-xs font-bold rounded-full w-fit flex items-center gap-1",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
