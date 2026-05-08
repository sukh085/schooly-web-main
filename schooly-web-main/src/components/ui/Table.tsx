import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
    headers: React.ReactNode[];
}

export function Table({
    className,
    headers,
    children,
    ...props
}: TableProps) {
    return (
        <div className="w-full overflow-x-auto rounded-xl border border-outline-variant/10">
            <table className={cn("w-full text-left border-collapse", className)} {...props}>
                <thead className="bg-surface-container-low text-on-surface-variant font-headline text-xs uppercase tracking-wider">
                    <tr>
                        {headers.map((header, idx) => (
                            <th key={idx} className="px-6 py-4 font-black">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                    {children}
                </tbody>
            </table>
        </div>
    );
}

export function TableRow({ className, children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
    return (
        <tr className={cn("hover:bg-surface-container-low/50 transition-colors bg-white", className)} {...props}>
            {children}
        </tr>
    );
}

export function TableCell({ className, children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
    return (
        <td className={cn("px-6 py-4 text-sm text-on-surface", className)} {...props}>
            {children}
        </td>
    );
}
