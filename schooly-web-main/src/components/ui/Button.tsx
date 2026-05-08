import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Icon } from './Icon';
import { useActionCenter } from '../action/ActionCenter';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'error' | 'surface';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    icon?: string;
    iconPosition?: 'left' | 'right';
    isLoading?: boolean;
}

export function Button({
    className,
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'left',
    isLoading,
    children,
    onClick,
    type = 'button',
    ...props
}: ButtonProps) {
    const { openAction } = useActionCenter();
    const baseStyles = "inline-flex items-center justify-center rounded-md font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.02] hover:bg-primary-container",
        secondary: "bg-secondary text-white shadow-lg shadow-secondary/20 hover:scale-[1.02]",
        outline: "border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-low",
        ghost: "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
        error: "bg-error text-white shadow-lg shadow-error/20 hover:scale-[1.02]",
        surface: "bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-low"
    };

    const sizes = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
        icon: "p-2 rounded-full"
    };

    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
        if (onClick) {
            onClick(event);
            return;
        }
        if (type === 'submit' || props.disabled) {
            return;
        }

        const inferredLabel = event.currentTarget.textContent?.trim() || 'Action';
        openAction({ label: inferredLabel });
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            onClick={handleClick}
            type={type}
            {...props}
        >
            {isLoading ? (
                <span className="animate-spin mr-2 border-2 border-current border-t-transparent rounded-full w-4 h-4"></span>
            ) : icon && iconPosition === 'left' ? (
                <Icon name={icon} className={cn(size === 'icon' ? '' : 'mr-2', size === 'lg' ? 'text-xl' : 'text-lg')} />
            ) : null}

            {size !== 'icon' && children}

            {icon && iconPosition === 'right' && !isLoading && (
                <Icon name={icon} className={cn("ml-2", size === 'lg' ? 'text-xl' : 'text-lg')} />
            )}
        </button>
    );
}
