import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const inventoryItems = [
    { name: 'Oxford Math G12', category: 'Textbooks', stock: 42, totalStock: 60, price: 84.00, supplier: 'Oxford Pub.', icon: 'book', variant: 'primary' as const },
    { name: 'H-2 Pencils (Box)', category: 'Stationery', stock: 8, totalStock: 50, price: 12.50, supplier: 'Global Stationery', icon: 'edit', variant: 'error' as const },
    { name: 'Lab Microscopes', category: 'Equipment', stock: 21, totalStock: 40, price: 320.00, supplier: 'Sci-Tech Solutions', icon: 'biotech', variant: 'secondary' as const },
    { name: 'ChromeBook v11', category: 'Digital', stock: 150, totalStock: 150, price: 210.00, supplier: 'Apple/Chrome Direct', icon: 'laptop_chromebook', variant: 'primary' as const },
];

const recentInvoices = [
    { id: 'INV-2094', date: 'April 12, 2024', status: 'Paid', variant: 'tertiary' as const },
    { id: 'INV-2095', date: 'April 14, 2024', status: 'Pending', variant: 'error' as const },
];

export function InventoryManagement() {
    return (
        <div className="space-y-10">
            {/* Page Hero Section */}
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline mb-2">Inventory Dashboard</h1>
                    <p className="text-on-surface-variant font-medium opacity-80">Asset & Stock Management</p>
                </div>
                <Button size="lg" icon="add" className="bg-gradient-to-br from-primary to-primary-container text-white shadow-xl shadow-primary/20">
                    Add Stock
                </Button>
            </section>

            {/* KPI Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-8 group overflow-hidden relative border-none shadow-sm flex flex-col justify-between">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                    <div>
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                            <Icon name="inventory_2" />
                        </div>
                        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Total Items</h3>
                    </div>
                    <p className="text-4xl font-black text-on-surface mt-4 font-headline">1,284 <span className="text-sm font-medium text-tertiary-container ml-2">+4.5%</span></p>
                </Card>

                <Card className="p-8 group border-none shadow-sm flex flex-col justify-between bg-error/5">
                    <div>
                        <div className="w-12 h-12 bg-error/10 text-error rounded-xl flex items-center justify-center mb-4">
                            <Icon name="warning" />
                        </div>
                        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Low Stock Alerts</h3>
                    </div>
                    <p className="text-4xl font-black text-error mt-4 font-headline">12 <span className="text-sm font-medium opacity-70 ml-2 uppercase tracking-widest">critical</span></p>
                </Card>

                <Card className="p-8 group overflow-hidden relative border-none shadow-sm flex flex-col justify-between">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-tertiary/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                    <div>
                        <div className="w-12 h-12 bg-tertiary/10 text-tertiary rounded-xl flex items-center justify-center mb-4">
                            <Icon name="account_balance_wallet" />
                        </div>
                        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Total Stock Value</h3>
                    </div>
                    <p className="text-4xl font-black text-on-surface mt-4 font-headline">$42,900 <span className="text-sm font-medium text-on-surface-variant ml-1 uppercase tracking-widest">USD</span></p>
                </Card>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left Sidebar */}
                <div className="lg:col-span-1 space-y-8">
                    <Card className="p-8 border-none bg-surface-container-low shadow-sm">
                        <h4 className="text-lg font-bold font-headline mb-6 flex items-center gap-2">
                            <Icon name="tune" className="text-primary" /> Filters
                        </h4>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Search Catalog</label>
                                <Input icon="search" placeholder="Item name or ID..." className="bg-white border-none" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Item Group</label>
                                {['Textbooks', 'Stationery', 'Lab Equipment', 'Digital Assets'].map((group, idx) => (
                                    <label key={group} className="flex items-center gap-3 px-4 py-3 bg-white hover:bg-slate-50 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-slate-100">
                                        <input type="checkbox" defaultChecked={idx === 0} className="rounded-md border-slate-200 text-primary focus:ring-primary h-5 w-5" />
                                        <span className="text-sm font-medium text-on-surface-variant">{group}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </Card>

                    <Card className="p-8 border-none shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h4 className="text-lg font-bold font-headline">Recent Invoices</h4>
                            <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-primary p-0 h-auto hover:bg-transparent">View All</Button>
                        </div>
                        <div className="space-y-4">
                            {recentInvoices.map((inv, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-container-low transition-colors group cursor-pointer border border-transparent hover:border-slate-100">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                                            <Icon name="receipt" className="text-sm" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold leading-tight">{inv.id}</p>
                                            <p className="text-[10px] text-on-surface-variant/40 font-bold uppercase tracking-wider">{inv.date}</p>
                                        </div>
                                    </div>
                                    <Badge variant={inv.variant} className="text-[8px]">{inv.status}</Badge>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Main Table Content */}
                <div className="lg:col-span-3 space-y-6">
                    <Card className="border-none shadow-sm overflow-hidden p-0">
                        <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container">
                            <h4 className="text-xl font-bold font-headline">Stock Management</h4>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" icon="download" className="text-on-surface-variant/40 hover:text-primary" />
                                <Button variant="ghost" size="icon" icon="print" className="text-on-surface-variant/40 hover:text-primary" />
                                <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant/40 hover:text-primary" />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <Table headers={['Item Name', 'Category', 'Current Stock', 'Unit Price', 'Supplier', '']}>
                                {inventoryItems.map((item, idx) => (
                                    <TableRow key={idx}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.variant === 'primary' ? 'bg-primary/10 text-primary' : 'bg-error/10 text-error'}`}>
                                                    <Icon name={item.icon} className="text-lg" />
                                                </div>
                                                <span className="font-bold text-on-surface">{item.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-xs font-bold text-on-surface-variant/60 uppercase">{item.category}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <span className={`text-sm font-bold w-8 ${item.stock < 10 ? 'text-error font-black' : 'text-on-surface'}`}>{item.stock}</span>
                                                <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all ${item.stock < 10 ? 'bg-error' : item.stock < 30 ? 'bg-primary' : 'bg-tertiary'}`}
                                                        style={{ width: `${(item.stock / item.totalStock) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-bold text-sm">${item.price.toFixed(2)}</TableCell>
                                        <TableCell className="text-xs font-bold text-on-surface-variant/60 uppercase">{item.supplier}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant/40 hover:text-primary" />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                        <div className="px-8 py-5 bg-surface-container-low/30 border-t border-surface-container flex items-center justify-between">
                            <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Showing 4 of 1,284 assets</p>
                            <div className="flex gap-4">
                                <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-primary hover:bg-transparent">Previous</Button>
                                <div className="flex gap-1">
                                    <Button size="sm" className="h-8 w-8 min-w-0 p-0 rounded-lg">1</Button>
                                    <Button variant="surface" size="sm" className="h-8 w-8 min-w-0 p-0 rounded-lg text-on-surface">2</Button>
                                </div>
                                <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest text-primary hover:bg-transparent">Next</Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
