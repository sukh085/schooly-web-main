import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    footer?: React.ReactNode;
}

export function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    footer
}: ModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    const sizes = {
        sm: 'max-w-md',
        md: 'max-w-2xl',
        lg: 'max-w-4xl',
        xl: 'max-w-6xl'
    };

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity" 
                onClick={onClose}
            />
            
            {/* Modal Panel */}
            <div className={cn(
                "relative w-full bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300",
                sizes[size]
            )}>
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-6 border-b border-surface-container">
                    <h3 className="text-xl font-bold font-headline text-on-surface">{title}</h3>
                    <Button variant="ghost" size="icon" onClick={onClose} icon="close" />
                </div>
                
                {/* Body */}
                <div className="flex-1 overflow-y-auto px-8 py-8 no-scrollbar">
                    {children}
                </div>
                
                {/* Footer */}
                {footer && (
                    <div className="px-8 py-6 border-t border-surface-container bg-surface-container-lowest flex justify-end gap-3">
                        {footer}
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
}
