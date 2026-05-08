import type { InputHTMLAttributes } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Icon } from './Icon';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: string;
}

export function Input({
    className,
    label,
    error,
    icon,
    id,
    ...props
}: InputProps) {
    return (
        <div className="w-full space-y-2">
            {label && (
                <label htmlFor={id} className="block text-sm font-bold text-on-surface ml-1">
                    {label} {props.required && <span className="text-error">*</span>}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <Icon name={icon} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
                )}
                <input
                    id={id}
                    className={cn(
                        "w-full bg-surface-container-low border-none rounded-md focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none text-on-surface placeholder:text-on-surface-variant/50",
                        icon ? "pl-12 pr-5 py-4" : "px-5 py-4",
                        error && "ring-2 ring-error/20 bg-error-container/10",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && <p className="text-xs font-bold text-error ml-1">{error}</p>}
        </div>
    );
}
