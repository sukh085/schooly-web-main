import { Icon } from './ui/Icon';
import { useActionCenter } from './action/ActionCenter';

export function Header() {
    const { openAction } = useActionCenter();

    return (
        <header className="flex items-center justify-between px-10 w-full sticky top-0 z-50 bg-background/80 backdrop-blur-md h-20 shadow-[0_8px_24px_rgba(11,28,48,0.06)] font-headline font-semibold tracking-tight">
            <div className="flex items-center flex-1 max-w-xl">
                <div className="relative w-full">
                    <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                        className="w-full bg-surface-container-low border-none rounded-md py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary text-sm font-medium transition-all outline-none"
                        placeholder="Search students, staff, or modules..."
                        type="text"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6 ml-8">
                <button
                    type="button"
                    onClick={() => openAction({ label: 'School Switcher' })}
                    className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full text-sm text-on-surface-variant cursor-pointer hover:bg-surface-container transition-colors"
                >
                    <span>School Switcher</span>
                    <Icon name="expand_more" className="ml-2 text-xs" />
                </button>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => openAction({ label: 'Notifications', details: 'Notification center opened for front-office updates, fee reminders, and attendance alerts.' })}
                        className="relative p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                    >
                        <Icon name="notifications" />
                        <span className="absolute top-2 right-2 w-4 h-4 bg-error text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                            3
                        </span>
                    </button>
                    <button
                        type="button"
                        onClick={() => openAction({ label: 'Apps Launcher' })}
                        className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                    >
                        <Icon name="apps" />
                    </button>
                    <button
                        type="button"
                        onClick={() => openAction({ label: 'Settings' })}
                        className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
                    >
                        <Icon name="settings" />
                    </button>
                </div>

                <div className="flex items-center gap-3 pl-6 border-l border-outline-variant/30">
                    <div className="text-right">
                        <p className="text-sm font-bold text-on-surface leading-none">Admin User</p>
                        <p className="text-xs text-on-surface-variant">Super Admin</p>
                    </div>
                    <img
                        alt="User"
                        className="w-10 h-10 rounded-full object-cover border-2 border-primary-fixed"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5G-a0UGz0GdSZufkIaMwlvf7XzpHOSxybKrWl9YxqWBMaeBGr69C9S93xmIessbGD4qT3RXMcil2m-o5dEifUl8iWwmWIsR3Dg7Hrc5Yc7ROg1pcutoaPh7RdPX6LVjMfSI7r1OuihZ2Tll_v9F_a7aEyS2Jr0gJdub1pr_m2lohkXLB9BhCcNfComUOjn4zkAXIny1E64-ytUaRyiVusCTKm9M2kJlFL3xliOTuHeRbKCJS1K-u99WB3hJkIf6V_xCshENXZfnjg"
                    />
                </div>
            </div>
        </header>
    );
}
