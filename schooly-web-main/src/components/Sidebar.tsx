import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { Icon } from './ui/Icon';
import { useActionCenter } from './action/ActionCenter';

type SidebarItem = {
    name: string;
    icon: string;
    path?: string;
    action?: 'signout';
};

type SidebarSection = {
    id: string;
    label: string;
    items: SidebarItem[];
};

const sidebarSections: SidebarSection[] = [
    {
        id: 'home',
        label: '🏠 Home',
        items: [{ name: 'Dashboard', icon: 'dashboard', path: '/dashboard' }],
    },
    {
        id: 'students',
        label: '👨‍🎓 Students',
        items: [
            { name: 'All Students', icon: 'groups', path: '/dashboard/students' },
            { name: 'Add Student', icon: 'person_add', path: '/dashboard/admission' },
            { name: 'Admission Enquiry', icon: 'person_search', path: '/dashboard/admission-enquiry' },
            { name: 'Promote Students', icon: 'trending_up', path: '/dashboard/promote' },
            { name: 'Student Details', icon: 'person', path: '/dashboard/student-details' },
            { name: 'Student Admission', icon: 'person_add', path: '/dashboard/student-admission' },
            { name: 'Online Admission', icon: 'person_add', path: '/dashboard/online-admission' },
            { name: 'Student House', icon: 'house', path: '/dashboard/student-house' },
            { name: 'Student Reports', icon: 'description', path: '/dashboard/student-reports' },
            { name: 'Link Siblings', icon: 'group', path: '/dashboard/link-siblings' },

        ],
    },
    {
        id: 'class-and-study',
        label: '📚 Class & Study',
        items: [
            { name: 'Subjects', icon: 'subject', path: '/dashboard/subject-class-management' },
            { name: 'Class Timetable', icon: 'calendar_month', path: '/dashboard/timetable' },
            { name: 'Assignments', icon: 'assignment', path: '/dashboard/assignments' },
            { name: 'Student Submissions', icon: 'upload_file', path: '/dashboard/submissions' },
        ],
    },
    {
        id: 'teachers-and-staff',
        label: '🧑‍🏫 Teachers & Staff',
        items: [
            { name: 'Staff List', icon: 'badge', path: '/dashboard/hr' },
            { name: 'Teacher Workload', icon: 'calendar_today', path: '/dashboard/teacher-workload' },
            { name: 'Payroll', icon: 'receipt_long', path: '/dashboard/payroll' },
        ],
    },
   {
    id: 'attendance',
    label: '📅 Attendance',
    items: [
        // { name: 'Take Attendance', icon: 'event_available', path: '/dashboard/attendance' },
        // { name: 'Daily Attendance Report', icon: 'today', path: '/dashboard/daily-attendance' },
        // { name: 'Staff Attendance', icon: 'how_to_reg', path: '/dashboard/staff-attendance' },

        // ✅ NEW ADDED ITEMS
        { name: 'Student Attendance', icon: 'groups', path: '/dashboard/student-attendance' },
        { name: 'Student Leave', icon: 'event_note', path: '/dashboard/student-leave' },
        {name : 'Attendance Reports', icon: 'bar_chart', path: '/dashboard/attendance-reports' },
    ],
},
{
    id:'lesson-module',
    label: 'LessonModule',
    items:[
        {name:"Lesson", icon:"auto_awesome", path:"/dashboard/lesson"},
        {name:"Manage Planner", icon:"auto_awesome", path:"/dashboard/manage-planner"},
        {name:"Topic", icon:"auto_awesome", path:"/dashboard/topic"},
        {name:"Topic Report", icon:"auto_awesome", path:"/dashboard/topic-report"},
        {name:"Lesson Report", icon:"auto_awesome", path:"/dashboard/lesson-report"},
    ]
},
    {
        id: 'exams-and-results',
        label: '📝 Exams & Results',
        items: [
//             { name: 'Exam Setup', icon: 'event_note', path: '/dashboard/exam-schedule' },
//             { name: 'View Results', icon: 'analytics', path: '/dashboard/exams' },
//             { name: 'Admit Cards', icon: 'art_track', path: '/dashboard/admit-card-designer' },
            { name: 'Term Setup', icon: 'event_note', path: '/dashboard/exam-term' },
            { name: 'Exam Setup Student', icon: 'event_note', path: '/dashboard/exam-list' },
            {name:'Exam Schedule Student', icon:'sports_soccer', path:'/dashboard/exam-schedules-student'},
            { name: 'Admit Card Students', icon: 'art_track', path: '/dashboard/exam-admit-card' },
            { name: 'Marks Entry', icon: 'edit_note', path: '/dashboard/exam-marks-entry' },
            { name: 'Co-Curricular Grades', icon: 'sports_soccer', path: '/dashboard/exam-co-curricular' },
            { name: 'Teacher Remark', icon: 'comment', path: '/dashboard/exam-teacher-remarks' },
            { name: 'Grade List', icon: 'grade', path: '/dashboard/exam-grades' },
            { name: 'Division', icon: 'splitscreen', path: '/dashboard/exam-division' },
            { name: 'Exam Attendance', icon: 'how_to_reg', path: '/dashboard/exam-attendance' },
            { name: 'Report Card', icon: 'description', path: '/dashboard/exam-report-card' },
            { name: 'Examination Reports', icon: 'analytics', path: '/dashboard/examination-reports' },
            {name:'Report Generation', icon:'description',path:'/dashboard/report-card-generation'}
        ],
    },
    {
    id: 'disciplinary',
    label: '⚖️ Disciplinary',
    items: [
        {
            name: "Assessment",
            icon: "assessment",
            path: "/dashboard/discipline-assessment",
        },
        {
            name: "Report",
            icon: "description",
            path: "/dashboard/discipline-report",
        },
    ],
    },
    {
        id:'homework',
        label:'Homework',
        items:[
            {name:'HomeWork', icon:'add', path:'/dashboard/homework'},
            {name:'ClassWork', icon:'search', path:'/dashboard/classwork'},
            {name:'UnAssignedReport', icon:'list', path:'/dashboard/unassigned-report'},
            {name:'HWReport', icon:'list', path:'/dashboard/hw-report'},
            {name:'CWReport', icon:'list', path:'/dashboard/cw-report'},
        ],
    },
    {
        id: 'fees',
        label: '💰 Fees',
        items: [
            { name: 'Collect Fees', icon: 'payments', path: '/dashboard/finance' },
            { name: 'Fee Installments', icon: 'account_balance_wallet', path: '/dashboard/fees-management' },
            { name: 'Search Due Fees', icon: 'search_check', path: '/dashboard/fee-search' },
            {name : 'Demand Notices', icon: 'notification_important', path: '/dashboard/demand-notice' },
            {name: 'Payment Recipts', icon: 'receipt', path: '/dashboard/payment-receipts' },
        ],
    },
    {   
    id:'income',
    label:'Income',
    items:[
        {name:'Add Income', icon:'add', path:'/dashboard/add-income'},
        {name:'Search Income', icon:'search', path:'/dashboard/search-income'},
        {name:'Income Head', icon:'list', path:'/dashboard/income-head'},
    ],
    },
    {
        id: 'school-office',
        label: '🏫 School Office',
        items: [
            { name: 'Front Desk', icon: 'meeting_room', path: '/dashboard/front-office' },
            { name: 'Complaints', icon: 'report_gmailerrorred', path: '/dashboard/complaints-postal' },
            { name: 'Postal Records', icon: 'mail', path: '/dashboard/complaints-postal' },
            { name: 'Inventory', icon: 'inventory_2', path: '/dashboard/inventory' },
            { name: 'Library', icon: 'local_library', path: '/dashboard/library' },
        ],
    },
    {
        id: 'communication',
        label: '📢 Communication',
        items: [
            { name: 'Send Messages', icon: 'chat', path: '/dashboard/communication-hub' },
            { name: 'Message History', icon: 'history', path: '/dashboard/communication-logs' },
        ],
    },
    {
        id: 'settings',
        label: '⚙️ Settings',
        items: [{ name: 'Roles & Permissions', icon: 'admin_panel_settings', path: '/dashboard/roles' }],
    },
    {
        id: 'help',
        label: '🆘 Help',
        items: [
            { name: 'Support', icon: 'help_outline', path: '/dashboard/support' },
            { name: 'Sign Out', icon: 'logout', action: 'signout' },
        ],
    },
];

function isPathActive(currentPath: string, itemPath?: string) {
    if (!itemPath) {
        return false;
    }
    if (itemPath === '/dashboard') {
        return currentPath === '/dashboard';
    }
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
}

export function Sidebar() {
    const { pathname } = useLocation();
    const { openAction } = useActionCenter();
    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() =>
        Object.fromEntries(sidebarSections.map((section) => [section.id, true]))
    );

    useEffect(() => {
        const activeSection = sidebarSections.find((section) =>
            section.items.some((item) => isPathActive(pathname, item.path))
        );

        if (activeSection && !expandedSections[activeSection.id]) {
            setExpandedSections((previous) => ({ ...previous, [activeSection.id]: true }));
        }
    }, [expandedSections, pathname]);

    const toggleSection = (sectionId: string) => {
        setExpandedSections((previous) => ({
            ...previous,
            [sectionId]: !previous[sectionId],
        }));
    };

    return (
        <aside className="h-screen w-72 rounded-r-xl sticky left-0 top-0 flex flex-col py-8 gap-y-2 bg-white/60 backdrop-blur-[20px] bg-linear-to-b from-white/80 to-[#f8f9ff]/80 z-40 border-r border-outline-variant/10 shrink-0">
            <div className="px-8 mb-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg">
                    <Icon name="school" fill className="text-2xl" />
                </div>
                <div>
                    <h2 className="text-on-surface font-headline font-bold text-lg leading-tight">Main Campus</h2>
                    <p className="text-on-surface-variant text-xs font-medium">AY 2024-25</p>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto no-scrollbar py-2 px-2">
                <div className="space-y-2">
                    {sidebarSections.map((section) => {
                        const isExpanded = expandedSections[section.id];
                        return (
                            <section key={section.id} className="rounded-2xl bg-white/40 border border-outline-variant/10">
                                <button
                                    type="button"
                                    onClick={() => toggleSection(section.id)}
                                    className="w-full flex items-center justify-between px-4 py-3 text-left"
                                >
                                    <span className="text-xs font-bold tracking-wide text-on-surface">{section.label}</span>
                                    <Icon
                                        name={isExpanded ? 'expand_less' : 'expand_more'}
                                        className="text-on-surface-variant text-lg"
                                    />
                                </button>

                                {isExpanded && (
                                    <div className="pb-2">
                                        {section.items.map((item) => {
                                            const isActive = isPathActive(pathname, item.path);
                                            if (item.action === 'signout') {
                                                return (
                                                    <button
                                                        key={item.name}
                                                        type="button"
                                                        onClick={() => openAction({ label: 'Sign Out', details: 'Sign-out workflow can be connected to school ERP authentication service.' })}
                                                        className="w-[calc(100%-1rem)] mx-2 py-2.5 flex items-center px-4 rounded-xl transition-all duration-200 font-body text-sm text-on-surface-variant hover:bg-error-container/20 hover:translate-x-1"
                                                    >
                                                        <Icon name={item.icon} className="mr-3 text-error" />
                                                        <span>{item.name}</span>
                                                    </button>
                                                );
                                            }

                                            return (
                                                <NavLink
                                                    key={item.name}
                                                    to={item.path!}
                                                    className={clsx(
                                                        'mx-2 py-2.5 flex items-center px-4 rounded-xl transition-all duration-200 font-body text-sm',
                                                        isActive
                                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                                            : 'text-on-surface-variant hover:bg-primary-container/10 hover:translate-x-1'
                                                    )}
                                                >
                                                    <Icon name={item.icon} className="mr-3 text-lg" />
                                                    <span>{item.name}</span>
                                                </NavLink>
                                            );
                                        })}
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            </nav>
        </aside>
    );
}