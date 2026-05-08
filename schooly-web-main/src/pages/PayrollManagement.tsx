import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const payrollTrends = [
    { month: 'Jul', actual: 24, budget: 32 },
    { month: 'Aug', actual: 30, budget: 36 },
    { month: 'Sep', actual: 34, budget: 40 },
    { month: 'Oct', actual: 44, budget: 48, current: true },
];

const staffSalaries = [
    {
        name: 'Dr. Aris Thorne',
        role: 'Department Head',
        basic: 5200,
        allowance: 800,
        deduction: 450,
        net: 5550,
        status: 'Paid',
        variant: 'tertiary' as const,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd-VIWOs1XGq6mFmbjs5mgA--xCLh818qWkf1jSHKYHpagWq1dWtrZpzG9XAqmOnn1tLZNE1sKMQ0d82qGU9x-p5DMpFwO3aUzfpkxSZ90bYP5Q_2e0OdivwxE05Qkv-aAATOJuFm0r6SUA3AyeTAAK4INwQSr4_rpVPwUUYRVDBjT5MijgqrpovLJ6lVhEJn-lDdW1ULgLdnJ5vNYpZlbTkIn35dRZka06sQSa0Ynx63WVY_YtbYA0wM8yqKeby5rzB6-Fnrh1vuX'
    },
    {
        name: 'Sarah Jenkins',
        role: 'Sr. Lecturer',
        basic: 4100,
        allowance: 450,
        deduction: 210,
        net: 4340,
        status: 'Processing',
        variant: 'secondary' as const,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZU9XdHQ7Z_HvuwJSdppnKMSC0RKVNmptngjrJrMDUMNk3fzRBUisMzh2YfQS1EwI8ReRCksG2oD3wIeJSWTDbpWOokiPHjp2K2rcOk2594tskA3zjNuqR1pTN9FBNcHxR6-5FcU-jsNFVDs1QRt3PrgVa8lwjQaeMZblAbh55dx7WsLgNLMWJHnlChzaWV4nL93fGNQ6cQTp5czZG-GSahdvlQAzh0nv6T_OliZBg0sCxUhCtijYh6AOvFWIJg_DesFoB9H2o6lFH'
    },
    {
        name: 'Robert Fox',
        role: 'Admissions Office',
        basic: 3800,
        allowance: 300,
        deduction: 120,
        net: 3980,
        status: 'Pending',
        variant: 'error' as const,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgTz2Mi9_sZ906GWYAldTyBIM1lS51e22AhZ-XWmO1C_yBMxmnYHiUYx2kpKkNWJfjathTo-t9xL1bTd0AOOg6zXWdj_OBopNrrNFhiFR-Pu1rRJih_FHD7uvj4l5cAXKIDqoCN_atWCe5OcF126fkooPmFkE_POWentCPUYEKaXFXPUSuSxLtdyboyzSBtlNbHu92iTxJW-7mOd0T58o0Y065NnpWHQ6EJKMgVyzPbtFP5Gv_kqJcqwluPklZJTCLtk9sC-uNxt3Y'
    },
    {
        name: 'Emily Chen',
        role: 'Lab Assistant',
        basic: 2900,
        allowance: 200,
        deduction: 150,
        net: 2950,
        status: 'Paid',
        variant: 'tertiary' as const,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwimultZd54g-ydklgIbMze_o-NcGG33M8yieKEiLxSCP8hVaWFcdNhSqyni6NJWMiNqPUv-qeXuvtOnAvUU3AKxDUdp1TpRAylaCPG-VvDHnRFv-puKIf4aHqD1OLjqGYPRhmy8tIyCP6ypeDmtOeFbVsrOs-lnEFCZMq3VYZIOkbFJs6Keqfp6G7MGSFO_oOH1mBqLCvF5vE7tfvX7BZL5xGV_227mhDKEl0hpD5S2RKUh-50CbDMuKtWtjy5_zl9zjWz6TB1XEr'
    }
];

export function PayrollManagement() {
    return (
        <div className="space-y-10">
            {/* Page Header & Action */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black text-on-surface tracking-tight font-headline">Financial Overview</h1>
                    <p className="text-on-surface-variant font-medium">Monitor and execute salary distributions for the current cycle.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex bg-surface-container rounded-lg p-1 shadow-inner">
                        <Button size="sm" className="bg-white text-on-surface shadow-sm rounded-md px-4 hover:bg-white">October 2023</Button>
                        <Button variant="ghost" size="sm" className="text-on-surface-variant hover:text-on-surface px-4">All Months</Button>
                    </div>
                    <Button size="lg" icon="account_balance_wallet" className="bg-gradient-to-br from-primary to-primary-container text-white shadow-xl shadow-primary/20">
                        Generate Monthly Payroll
                    </Button>
                </div>
            </header>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Monthly Payout', value: '$248,500.00', icon: 'payments', variant: 'primary', growth: '+4.2%' },
                    { label: 'Pending Salaries', value: '$12,400.00', icon: 'hourglass_empty', variant: 'error', alert: 'Critical' },
                    { label: 'Taxes/Deductions', value: '$42,120.50', icon: 'account_balance', variant: 'outline' },
                    { label: 'Staff Paid', value: '142 / 160', icon: 'check_circle', variant: 'tertiary', sub: '88% Paid' },
                ].map((stat, idx) => (
                    <Card key={idx} className={`p-6 border-l-4 border-none shadow-sm space-y-4 ${idx === 0 ? 'border-primary' : idx === 1 ? 'border-error' : idx === 2 ? 'border-outline' : 'border-tertiary'}`}>
                        <div className="flex items-center justify-between">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${idx === 0 ? 'bg-primary/10 text-primary' : idx === 1 ? 'bg-error/10 text-error' : idx === 2 ? 'bg-slate-100 text-slate-600' : 'bg-tertiary/10 text-tertiary'}`}>
                                <Icon name={stat.icon} />
                            </div>
                            {stat.growth && <Badge variant="tertiary" className="text-[10px]">{stat.growth}</Badge>}
                            {stat.alert && <Badge variant="error" className="text-[10px]">{stat.alert}</Badge>}
                            {stat.sub && <span className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">{stat.sub}</span>}
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-black text-on-surface font-headline leading-tight">{stat.value}</h3>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Payroll Trends Chart */}
                <Card className="lg:col-span-12 xl:col-span-4 p-8 border-none bg-surface-container-low shadow-sm space-y-8">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-xl font-bold text-on-surface font-headline">Payroll Trends</h3>
                        <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant/40" />
                    </div>

                    <div className="relative h-64 w-full flex items-end justify-between px-2 pt-8 group">
                        <div className="absolute inset-x-0 top-12 h-px bg-outline-variant/10"></div>
                        <div className="absolute inset-x-0 top-32 h-px bg-outline-variant/10"></div>
                        <div className="absolute inset-x-0 top-52 h-px bg-outline-variant/10"></div>

                        {payrollTrends.map((bar, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-3 group/bar">
                                <div className={`w-10 rounded-t-lg relative transition-all duration-500 bg-surface-container-highest`} style={{ height: `${bar.budget * 4}px` }}>
                                    <div
                                        className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-700 ${bar.current ? 'bg-gradient-to-t from-primary to-indigo-400' : 'bg-primary/60 group-hover/bar:bg-primary'}`}
                                        style={{ height: `${bar.actual * 4}px` }}
                                    ></div>
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-widest ${bar.current ? 'text-primary' : 'text-on-surface-variant/40'}`}>{bar.month}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-outline-variant/10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-primary"></div>
                                <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">Actual Payout</span>
                            </div>
                            <span className="text-sm font-black font-headline">$248.5K</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-surface-container-highest"></div>
                                <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">Allocated Budget</span>
                            </div>
                            <span className="text-sm font-black font-headline">$260.0K</span>
                        </div>
                    </div>
                </Card>

                {/* Staff Salary Table */}
                <div className="lg:col-span-12 xl:col-span-8 space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-2">
                        <h3 className="text-xl font-bold text-on-surface font-headline">Staff Salary List</h3>
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <select className="bg-white border-none rounded-xl text-[10px] font-black uppercase tracking-widest py-3 pl-4 pr-10 focus:ring-2 ring-primary/20 shadow-sm outline-none">
                                <option>All Departments</option>
                                <option>Mathematics</option>
                                <option>Administration</option>
                            </select>
                            <Input icon="search" placeholder="Search staff..." className="w-48 h-10 shadow-sm" />
                        </div>
                    </div>

                    <Card className="border-none shadow-sm overflow-hidden p-0 bg-surface-container-low/50">
                        <Table headers={['Staff Member', 'Basic Pay', 'Allowances', 'Deductions', 'Net Salary', 'Status']}>
                            {staffSalaries.map((staff, idx) => (
                                <TableRow key={idx} className="hover:bg-white transition-colors">
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full border-2 border-surface shadow-sm overflow-hidden shrink-0">
                                                <img src={staff.image} alt={staff.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface leading-tight">{staff.name}</p>
                                                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-wider">{staff.role}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm font-medium">${staff.basic.toLocaleString()}</TableCell>
                                    <TableCell className="text-sm font-bold text-tertiary">+${staff.allowance}</TableCell>
                                    <TableCell className="text-sm font-bold text-error">-${staff.deduction}</TableCell>
                                    <TableCell className="text-sm font-black text-on-surface">${staff.net.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={staff.variant}>{staff.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </Table>
                    </Card>
                </div>
            </div>
        </div>
    );
}
