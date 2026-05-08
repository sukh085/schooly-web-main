import { Icon } from '../components/ui/Icon';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableRow, TableCell } from '../components/ui/Table';

const books = [
    {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '978-0743273565',
        category: 'Literature',
        id: 'LIB-8829',
        status: 'Available',
        variant: 'tertiary' as const,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ8KJxjsAAI20twv7Bedv6WTWeM-p6FyCoojsnQCPvidG0Vdd0iyJ3wzFCBtavsY0qtPIfmAMEWKQU0XPyvrOZOwVAcReRgZouJgcz3fnugZh5VXCq91uRJ_PrplGE6EWtp2sBulF_4zfuF42KbFRE_nEU6P9kyZoJg6AeytbmUPGuUconEhQzVFd8omNbjXxLzXW5N2v39jdSl2hcdvTMIa7KDx4Dgx44y9ONAbAK0QtmwKMPb4rrNO7xfzW8HUbXvaOwCKenm9_6'
    },
    {
        title: 'Quantum Mechanics',
        author: 'Richard Feynman',
        isbn: '978-0465062881',
        category: 'Physics',
        id: 'LIB-1044',
        status: 'Issued',
        variant: 'secondary' as const,
        due: 'Oct 24, 2023',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOxdcRUqQ6ZWrWi0Ghvxtnr6v8tIHiSZLFJhVUqig9eupAgVT0JslOpn8_aegt3Ir_e9CZd5rjECo8U1ma9ar6NdJaEavzntDyCQxNsOKm1U4p0eF3DERtYKPcWOMad4rXpdSlsudZxw9copcPnQVThdGFxNMpCn9uwEXD6WIqcWvPvaA2dzSKlQxUW7dFaWECBT3etHPNSyP-ZCwUMS-tIl8I7VBatgp-CqeuXy2IjgSGJpXcBrJATd3tfe34exwmqEh0fMnva203'
    },
    {
        title: 'Urban Sprawl',
        author: 'Jane Jacobs',
        isbn: '978-0679741763',
        category: 'Architecture',
        id: 'LIB-9902',
        status: 'Available',
        variant: 'tertiary' as const,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAMvM6jL411BtDWTyfWc1HQ3Yusrs7DiiU1_ISbFvCrVpuiR4Wls_qD9uG7m43RkdCTKdMCWPnDLwhKNR8_LAZq1fL-A4QiCykIOZ091iEE0mpE6dFR_7kyTKYBKrix6wAGrb0LAj64j8ecwnO4j6f4fOK245yxOJQbcsMZyuLmQ6UWqRLgyWXfifW7zZP7mautm6V4y7orOpkI8MwxlT0GexPIgDp-MZ63474BP8R4Sij_NrB7pwRi8VyWM5wJfhzh43rskU1Q7wh'
    },
    {
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        isbn: '978-0062316097',
        category: 'World History',
        id: 'LIB-7712',
        status: 'Reserved',
        variant: 'error' as const,
        reservedFor: 'Class 10A',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-UkM7a_GRcMPsU2aRtbBE7o8MA7Ws1LalFj5Rwq5KhKYbpqo1-2o3cuWIEra6hLeI2jbGmsQwh3nIn_cAVlgxXra4WMPvEZ7rjqyaKlpdTax1_0vHLO1CENL4GxH-47LMwS0Ja9BZitwCPdmKdLbn79_90aQYmdDmzo4xJqxhltERp_MbW-jfIoNcxIaPRqC3SWbQmM_oZGZgA_r8VA54s9ksdTzv0NXFxMxuuVon0mTtd--0616raMrukkzwBAuPxhUw8NyLbrPo'
    }
];

export function LibraryManagement() {
    return (
        <div className="space-y-10">
            {/* Page Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline mb-2">Library Management</h1>
                    <p className="text-on-surface-variant font-medium">Book Catalog & Issue System</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="surface" icon="filter_list">Advanced Filters</Button>
                    <Button icon="add">Add New Book</Button>
                </div>
            </header>

            {/* Search & Quick Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="flex-1 flex gap-2 bg-surface-container-low p-2 rounded-xl">
                    <div className="flex-1 relative">
                        <Input icon="search" placeholder="Search by Title, Author, or ISBN..." className="bg-transparent border-none" />
                    </div>
                    <select className="bg-white border-none rounded-lg text-sm font-bold px-4 outline-none focus:ring-2 focus:ring-primary h-12">
                        <option>All Categories</option>
                        <option>Literature</option>
                        <option>Mathematics</option>
                        <option>Science</option>
                    </select>
                </div>
                <div className="flex items-center gap-2 justify-end">
                    <Button variant="surface" size="icon" icon="grid_view" className="bg-white text-primary shadow-sm" />
                    <Button variant="ghost" size="icon" icon="list" className="text-on-surface-variant/40" />
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Catalog Grid */}
                <div className="col-span-12 xl:col-span-8 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {books.map((book, idx) => (
                            <Card key={idx} className="p-6 group relative overflow-hidden border-slate-100/50 hover:shadow-md transition-all">
                                <div className="absolute top-4 right-4">
                                    <Badge variant={book.variant} className="text-[10px]">{book.status}</Badge>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-24 h-32 rounded-lg overflow-hidden shadow-md shrink-0 border border-surface">
                                        <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex flex-col justify-between py-1 min-w-0">
                                        <div>
                                            <h3 className="text-lg font-bold font-headline leading-tight group-hover:text-primary transition-colors truncate">{book.title}</h3>
                                            <p className="text-sm font-medium text-on-surface-variant truncate">{book.author}</p>
                                        </div>
                                        <div className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest leading-relaxed">
                                            <p>ISBN: {book.isbn}</p>
                                            <p>CAT: {book.category}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                                    <span className="text-[10px] font-black text-primary tracking-widest">{book.id}</span>
                                    {book.due ? (
                                        <span className="text-[10px] font-bold text-error uppercase tracking-wider">Due: {book.due}</span>
                                    ) : book.reservedFor ? (
                                        <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">For: {book.reservedFor}</span>
                                    ) : (
                                        <Button variant="ghost" size="sm" icon="chevron_right" iconPosition="right" className="text-[10px] font-black uppercase tracking-widest p-0 h-auto hover:bg-transparent text-on-surface-variant hover:text-primary">
                                            View Details
                                        </Button>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>

                    <Card className="border-none shadow-sm overflow-hidden p-0">
                        <div className="px-8 py-6 border-b border-surface-container flex justify-between items-center">
                            <h4 className="text-lg font-bold font-headline">Recent Inventory Updates</h4>
                            <Button variant="ghost" size="sm" className="text-[10px] font-bold text-primary uppercase tracking-widest p-0 h-auto hover:bg-transparent">View Full Registry</Button>
                        </div>
                        <Table headers={['Book Title', 'Author', 'ISBN', 'Status', 'Action']}>
                            {[
                                { title: 'Biology: Life on Earth', author: 'Teresa Audesirk', isbn: '0134483861', status: 'Available', variant: 'tertiary' as const },
                                { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '0262033844', status: 'Issued', variant: 'secondary' as const },
                            ].map((item, idx) => (
                                <TableRow key={idx}>
                                    <TableCell className="font-bold text-on-surface">{item.title}</TableCell>
                                    <TableCell className="text-sm text-on-surface-variant">{item.author}</TableCell>
                                    <TableCell className="text-xs font-mono text-on-surface-variant/60">{item.isbn}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.variant}>{item.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" icon="more_vert" className="text-on-surface-variant/40 hover:text-primary" />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </Table>
                    </Card>
                </div>

                {/* Action Panel */}
                <div className="col-span-12 xl:col-span-4 space-y-8">
                    <Card className="p-8 border-none bg-surface-container-low shadow-sm sticky top-28">
                        <h3 className="text-xl font-bold font-headline mb-8 flex items-center gap-2">
                            <Icon name="swap_horiz" className="text-primary" /> Quick Transaction
                        </h3>
                        <div className="bg-surface-container-lowest p-1 rounded-xl flex mb-10 shadow-inner">
                            <Button size="sm" className="flex-1 rounded-lg">Issue Book</Button>
                            <Button variant="ghost" size="sm" className="flex-1 rounded-lg text-on-surface-variant font-bold hover:text-on-surface">Return Book</Button>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest ml-1">Student/Staff ID</label>
                                <Input icon="person_search" placeholder="Scan ID or Enter ID No." className="bg-white border-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest ml-1">Book Accession No.</label>
                                <Input icon="barcode_scanner" placeholder="Scan Barcode or Accession ID" className="bg-white border-none" />
                            </div>
                            <Button className="w-full py-4 shadow-xl shadow-primary/20 mt-4" icon="arrow_forward" iconPosition="right">
                                Process Transaction
                            </Button>
                        </div>

                        <div className="mt-10 p-4 bg-white/40 border border-white/60 rounded-xl space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                                <span className="text-on-surface-variant/60">Daily Transactions:</span>
                                <span className="text-on-surface">14</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                                <span className="text-on-surface-variant/60">Pending Returns:</span>
                                <span className="text-secondary font-black">08</span>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-8 border-none shadow-sm space-y-6">
                        <h3 className="text-lg font-bold font-headline">Recent Activity</h3>
                        <div className="space-y-6">
                            {[
                                { user: 'Liam Wilson', id: '2209', action: 'issued', book: 'Macbeth', time: '2 mins ago', icon: 'assignment_ind', variant: 'primary' },
                                { user: 'Sarah Chen', id: '1044', action: 'returned', book: 'Calculus I', time: '15 mins ago', icon: 'keyboard_return', variant: 'tertiary' },
                            ].map((activity, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${activity.variant === 'primary' ? 'bg-primary/10 text-primary' : 'bg-tertiary/10 text-tertiary'}`}>
                                        <Icon name={activity.icon} className="text-sm" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-on-surface">
                                            {activity.user} <span className="font-normal text-on-surface-variant/60">(ID: {activity.id})</span> {activity.action} <span className="text-primary">{activity.book}</span>
                                        </p>
                                        <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest mt-1">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
