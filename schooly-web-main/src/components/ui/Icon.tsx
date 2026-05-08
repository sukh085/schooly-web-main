import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface IconProps {
    name: string;
    className?: string;
    fill?: boolean;
}

export function Icon({ name, className, fill = false }: IconProps) {
    return (
        <span
            className={cn("material-symbols-outlined", className)}
            style={{ fontVariationSettings: `'FILL' ${fill ? 1 : 0}` }}
        >
            {name}
        </span>
    );
}
