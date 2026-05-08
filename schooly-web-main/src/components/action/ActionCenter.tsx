import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

type ActionRequest = {
    label: string;
    details?: string;
};

type ActionCenterContextValue = {
    openAction: (request: ActionRequest) => void;
};

const ActionCenterContext = createContext<ActionCenterContextValue>({
    openAction: () => undefined,
});

type ActionModalState = {
    isOpen: boolean;
    title: string;
    message: string;
};

const pageLabels: Record<string, string> = {
    '/': 'Dashboard',
    '/students': 'Student Directory',
    '/admission': 'Student Admission',
    '/admission-enquiry': 'Admission Enquiry',
    '/attendance': 'Attendance',
    '/daily-attendance': 'Daily Attendance',
    '/staff-attendance': 'Staff Attendance',
    '/exam-schedule': 'Exam Setup',
    '/exams': 'Exam Results',
    '/fees-management': 'Fee Installments',
    '/finance': 'Fee Collection',
    '/library': 'Library',
    '/inventory': 'Inventory',
    '/front-office': 'Front Office',
    '/communication-hub': 'Communication Hub',
    '/communication-logs': 'Communication Logs',
    '/roles': 'Roles & Permissions',
};

function getPageLabel(pathname: string) {
    return pageLabels[pathname] ?? 'ERP Module';
}

export function ActionCenterProvider({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    const [modalState, setModalState] = useState<ActionModalState>({
        isOpen: false,
        title: '',
        message: '',
    });

    const pageLabel = useMemo(() => getPageLabel(pathname), [pathname]);

    const value = useMemo<ActionCenterContextValue>(() => ({
        openAction: ({ label, details }) => {
            const action = label.trim() || 'Action';
            const message = details
                ? details
                : `${action} is now wired for ${pageLabel}. This flow is configured for Indian school operations and can be connected to final backend APIs/workflows as needed.`;
            setModalState({
                isOpen: true,
                title: `${action} - ${pageLabel}`,
                message,
            });
        },
    }), [pageLabel]);

    return (
        <ActionCenterContext.Provider value={value}>
            {children}
            <Modal
                isOpen={modalState.isOpen}
                onClose={() => setModalState((previous) => ({ ...previous, isOpen: false }))}
                title={modalState.title}
                size="md"
                footer={<Button onClick={() => setModalState((previous) => ({ ...previous, isOpen: false }))}>OK</Button>}
            >
                <p className="text-sm text-on-surface-variant leading-relaxed">{modalState.message}</p>
            </Modal>
        </ActionCenterContext.Provider>
    );
}

export function useActionCenter() {
    return useContext(ActionCenterContext);
}
