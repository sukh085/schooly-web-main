import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { ActionCenterProvider } from '../components/action/ActionCenter';

export function DashboardLayout() {
    return (
        <ActionCenterProvider>
            <div className="min-h-screen flex overflow-hidden bg-background">
                <Sidebar />
                <main className="flex-1 flex flex-col overflow-hidden relative">
                    <Header />
                    <div className="flex-1 overflow-y-auto p-10">
                        <Outlet />
                    </div>
                </main>
            </div>
        </ActionCenterProvider>
    );
}