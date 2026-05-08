import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'white' | 'surface' | 'glass';
}

export function Card({
    className,
    variant = 'white',
    children,
    ...props
}: CardProps) {
    const variants = {
        white: "bg-white",
        surface: "bg-surface-container-low",
        glass: "bg-white/60 backdrop-blur-xl border border-white/20"
    };

    return (
        <div
            className={cn(
                "rounded-xl shadow-[0_8px_24px_rgba(11,28,48,0.04)]",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
