import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const roles = [
    { name: 'Academic Admin', description: 'Full management of academic cycles and faculty assignment.', active: true, count: 14 },
    { name: 'Super Admin', description: 'Unrestricted access to all system modules and settings.', count: 2 },
    { name: 'Teacher', description: 'Access to assigned classrooms, grading, and attendance.', count: 45 },
    { name: 'Librarian', description: 'Manage catalog, book issues, and late fee tracking.', count: 3 },
    { name: 'Accountant', description: 'Financial reporting, fee management, and payroll.', count: 5 },
];

const permissionGroups = [
    {
        group: 'Student Information',
        icon: 'person',
        items: [
            { name: 'Student Profiles', description: 'Bio-data, contact info, and parent details', permissions: [true, true, true, false, false] },
            { name: 'Medical Records', description: 'Allergies, vaccinations, and infirmary visits', permissions: [true, false, false, false, false] },
        ]
    },
    {
        group: 'Academics',
        icon: 'auto_stories',
        items: [
            { name: 'Curriculum & Subjects', description: 'Manage lesson plans and subject assignments', permissions: [true, true, true, true, true] },
            { name: 'Grading System', description: 'Finalize grade reports and GPA calculations', permissions: [true, true, true, false, false] },
        ]
    },
    {
        group: 'Finance',
        icon: 'account_balance',
        items: [
            { name: 'Fee Collection', description: 'Process payments and issue receipts', permissions: [true, false, false, false, false] },
            { name: 'Financial Audits', description: 'Full ledger access and yearly statements', permissions: [false, false, false, false, false], disabled: true },
        ]
    }
];

export function UserRoles() {
    return (
        <div className="flex-1 flex flex-col gap-8">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <nav className="flex items-center gap-2 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-2">
                        <span>Settings</span>
                        <Icon name="chevron_right" className="text-xs" />
                        <span className="text-primary">Roles & Permissions</span>
                    </nav>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">System Authorization</h1>
                    <p className="text-on-surface-variant mt-2 font-medium">Configure granular access levels for institutional personas.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="surface" icon="content_copy" className="rounded-xl px-6">Clone Role</Button>
                    <Button icon="save" className="rounded-xl px-6 shadow-xl shadow-primary/20">Save Changes</Button>
                </div>
            </header>

            <div className="flex-1 flex gap-10 overflow-hidden min-h-[600px]">
                {/* Role Selector */}
                <aside className="w-80 flex flex-col gap-6 shrink-0">
                    <div className="flex items-center justify-between">
                        <h3 className="font-black font-headline text-lg text-on-surface uppercase tracking-widest">Roles</h3>
                        <Button variant="ghost" size="icon" icon="add_circle" className="text-primary hover:bg-primary/5" />
                    </div>

                    <div className="flex-1 overflow-y-auto no-scrollbar pr-2 space-y-3">
                        {roles.map((role, idx) => (
                            <Card key={idx} className={`p-6 border-none cursor-pointer transition-all hover:shadow-lg ${role.active ? 'bg-white shadow-xl ring-2 ring-primary/20 border-l-[6px] border-primary' : 'bg-white/40 hover:bg-white shadow-sm'}`}>
                                <div className="flex items-start justify-between">
                                    <span className={`font-black uppercase tracking-tight ${role.active ? 'text-on-surface' : 'text-on-surface-variant/60'}`}>{role.name}</span>
                                    {role.active && <Icon name="check_circle" className="text-primary text-lg" />}
                                </div>
                                <p className="text-[10px] text-on-surface-variant/40 mt-2 font-medium leading-relaxed">{role.description}</p>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex -space-x-2">
                                        {[1, 2].map(i => (
                                            <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-200 shadow-sm overflow-hidden">
                                                <img src={`https://i.pravatar.cc/100?u=${role.name}${i}`} alt="user" />
                                            </div>
                                        ))}
                                        <div className="w-7 h-7 rounded-full border-2 border-white bg-surface-container flex items-center justify-center text-[8px] font-black text-on-surface-variant shadow-sm">+{role.count - 2}</div>
                                    </div>
                                    <Badge variant="surface" className="text-[8px] font-black uppercase tracking-widest">{role.count} Users</Badge>
                                </div>
                            </Card>
                        ))}
                    </div>
                </aside>

                {/* Permission Matrix */}
                <section className="flex-1 bg-white rounded-[2.5rem] shadow-sm border border-surface-container overflow-hidden flex flex-col">
                    <header className="p-8 border-b border-surface-container flex flex-col md:flex-row md:items-center justify-between gap-6 bg-surface-container-low/20">
                        <div>
                            <h3 className="font-black text-on-surface text-2xl font-headline tracking-tight">Permission Matrix: <span className="text-primary">Academic Admin</span></h3>
                            <p className="text-xs font-medium text-on-surface-variant/60 mt-1 uppercase tracking-widest">Manage access across the curator system</p>
                        </div>
                        <div className="flex items-center gap-4 bg-white p-2 px-6 rounded-full shadow-inner">
                            <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Global Access</span>
                            <div className="w-10 h-5 bg-primary rounded-full relative shadow-lg shadow-primary/20">
                                <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                            </div>
                        </div>
                    </header>

                    <div className="flex-1 overflow-y-auto no-scrollbar">
                        <Table headers={['Module / Feature', 'View', 'Create', 'Edit', 'Delete', 'Full Access']}>
                            {permissionGroups.map((group, gIdx) => (
                                <div key={gIdx}>
                                    <TableRow className="bg-surface-container-low/40">
                                        <TableCell colSpan={6}>
                                            <div className="flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-[0.2em] py-1">
                                                <Icon name={group.icon} className="text-sm" />
                                                {group.group}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                    {group.items.map((item, iIdx) => (
                                        <TableRow key={iIdx} className="hover:bg-slate-50 transition-colors">
                                            <TableCell>
                                                <p className="font-bold text-on-surface text-sm">{item.name}</p>
                                                <p className="text-[10px] font-medium text-on-surface-variant/40 uppercase tracking-tight leading-none mt-1">{item.description}</p>
                                            </TableCell>
                                            {item.permissions.map((p, pIdx) => (
                                                <TableCell key={pIdx} className="text-center group">
                                                    <input
                                                        type="checkbox"
                                                        checked={p}
                                                        disabled={item.disabled}
                                                        className={`w-5 h-5 rounded-lg border-2 border-surface-container text-primary focus:ring-primary/20 transition-all ${item.disabled ? 'opacity-20' : 'cursor-pointer hover:border-primary/50'}`}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </div>
                            ))}
                        </Table>
                    </div>

                    <footer className="p-8 border-t border-surface-container bg-surface-container-low/20 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-sm border border-amber-500/5">
                                <Icon name="info" className="text-xl" />
                            </div>
                            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest leading-relaxed">Changes will take effect for all users assigned to <span className="text-on-surface">Academic Admin</span> immediately after publishing.</p>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="ghost" className="text-xs font-black uppercase tracking-widest text-on-surface-variant/40">Discard Draft</Button>
                            <Button className="px-8 py-3 rounded-2xl shadow-xl shadow-primary/20">Publish Permissions</Button>
                        </div>
                    </footer>
                </section>
            </div>
        </div>
    );
}
