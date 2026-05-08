import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Table, TableCell, TableRow } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { ErrorState } from '../../components/ui/ErrorState';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { useCreatePayment, useFeeInvoicesByStudent } from '../../hooks/useFees';
import { moduleFlags } from '../../lib/config/moduleFlags';
import { fallbackFeeCollectionItems } from '../../lib/fallback/fees.fallback';
import type { ApiError } from '../../lib/api/errors';

const SCHOOL_ID = 1;
const STUDENT_ID = 1;

export function FeeCollection() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'CARD' | 'TRANSFER' | 'ONLINE'>('CASH');
    const [selection, setSelection] = useState<Record<string, boolean>>({});
    const useFeeApi = moduleFlags.feeInvoicesApi;
    const usePaymentApi = moduleFlags.paymentsApi;

    const invoicesQuery = useFeeInvoicesByStudent(String(STUDENT_ID), '1', { enabled: useFeeApi });
    const createPaymentMutation = useCreatePayment();

    const fees = useMemo(
        () => (useFeeApi ? (invoicesQuery.data ?? fallbackFeeCollectionItems) : fallbackFeeCollectionItems),
        [invoicesQuery.data, useFeeApi],
    );

    useEffect(() => {
        const next: Record<string, boolean> = {};
        fees.forEach((fee) => {
            next[fee.id] = fee.selected;
        });
        setSelection(next);
    }, [fees]);

    const totalAmount = fees.reduce((acc, fee) => (
        selection[fee.id] ? acc + fee.amount : acc
    ), 0);

    const selectedInvoices = fees.filter(fee => selection[fee.id]);

    const toggleFee = (id: string) => {
        setSelection(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleCreatePayment = async () => {
        if (!usePaymentApi || selectedInvoices.length === 0) return;
        await createPaymentMutation.mutateAsync({
            studentId: STUDENT_ID,
            schoolId: SCHOOL_ID,
            invoiceId: Number(selectedInvoices[0].id),
            feeItemIds: selectedInvoices.map(i => Number(i.id)),
            totalAmount,
            paymentDate: new Date().toISOString().split('T')[0],
            paymentMethod,
            sendSmsReceipt: true,
        });
    };

    return (
        <div className="flex flex-col lg:flex-row gap-10 h-full overflow-hidden">
            <div className="flex-1 flex flex-col gap-8 overflow-y-auto no-scrollbar pb-10">
                <Card className="p-6 flex items-center gap-6 border-none">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-primary/5 flex-shrink-0">
                        <img className="w-full h-full object-cover" src="https://i.pravatar.cc/150?img=47" alt="Student" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="font-headline font-bold text-xl text-on-surface">Elena Rodriguez</h3>
                            <Badge variant="tertiary">Active Enrollment</Badge>
                        </div>
                        <div className="flex gap-4 text-sm text-on-surface-variant">
                            <span className="flex items-center gap-1"><Icon name="badge" className="text-base" /> ID: AC-2023-458</span>
                            <span className="flex items-center gap-1"><Icon name="school" className="text-base" /> Grade 8-B</span>
                            <span className="flex items-center gap-1"><Icon name="person" className="text-base" /> Guardian: Marco Rodriguez</span>
                        </div>
                    </div>
                    <Button variant="ghost" icon="swap_horiz" onClick={() => setIsSearchOpen(true)}>Change Student</Button>
                </Card>

                {useFeeApi && invoicesQuery.isError && (
                    <ErrorState error={invoicesQuery.error as ApiError} onRetry={() => invoicesQuery.refetch()} />
                )}

                {useFeeApi && invoicesQuery.isLoading && <TableSkeleton rows={4} cols={5} />}

                <section className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h4 className="font-headline font-bold text-on-surface">Fee Breakdown</h4>
                        <div className="flex gap-2">
                            <Button variant="surface" size="sm">Filter by Term</Button>
                            <Button size="sm">Apply Discount</Button>
                        </div>
                    </div>
                    <Table headers={['Select', 'Category', 'Due Date', 'Amount', 'Status']}>
                        {fees.map((fee) => (
                            <TableRow key={fee.id}>
                                <TableCell>
                                    <input
                                        type="checkbox"
                                        checked={Boolean(selection[fee.id])}
                                        onChange={() => toggleFee(fee.id)}
                                        disabled={fee.status === 'PAID'}
                                        className="rounded text-primary focus:ring-primary h-5 w-5 bg-surface-container border-none cursor-pointer disabled:opacity-30"
                                    />
                                </TableCell>
                                <TableCell className="font-semibold text-on-surface">{fee.category}</TableCell>
                                <TableCell className="text-on-surface-variant font-medium">{fee.date}</TableCell>
                                <TableCell className="font-bold text-on-surface">${fee.amount.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Badge variant={fee.variant}>{fee.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                </section>

                <section className="space-y-4">
                    <h4 className="font-headline font-bold text-on-surface">Payment Method</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { name: 'CASH', icon: 'payments' },
                            { name: 'CARD', icon: 'credit_card' },
                            { name: 'TRANSFER', icon: 'account_balance' },
                            { name: 'ONLINE', icon: 'language' },
                        ].map((method) => (
                            <button
                                key={method.name}
                                onClick={() => setPaymentMethod(method.name as 'CASH' | 'CARD' | 'TRANSFER' | 'ONLINE')}
                                className={`flex flex-col items-center gap-3 p-6 rounded-2xl transition-all ${paymentMethod === method.name ? 'bg-white border-2 border-primary text-primary shadow-lg shadow-primary/5' : 'bg-white border border-outline-variant hover:border-primary/50 text-on-surface-variant'}`}
                            >
                                <Icon name={method.icon} className="text-3xl" fill={paymentMethod === method.name} />
                                <span className="font-semibold text-sm">{method.name}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                    <input type="checkbox" checked id="sms" className="w-5 h-5 rounded text-primary focus:ring-primary bg-white border-none" readOnly />
                    <label htmlFor="sms" className="text-sm font-medium text-primary">Send receipt via SMS to guardian (Marco Rodriguez: +1 442-998-XX)</label>
                </div>
            </div>

            <div className="w-full lg:w-[400px] flex flex-col gap-6">
                <Card className="flex-1 flex flex-col overflow-hidden border-none shadow-2xl shadow-primary/10">
                    <div className="p-8 bg-primary text-white relative overflow-hidden shrink-0">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="relative flex justify-between items-start mb-6">
                            <div className="flex items-center gap-2">
                                <Icon name="school" className="text-3xl" fill />
                                <span className="font-headline font-black text-lg tracking-tight">SCHOLAR</span>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Invoice No.</p>
                                <p className="font-bold text-sm">INV-{new Date().getFullYear()}-00941</p>
                            </div>
                        </div>
                        <div className="relative">
                            <p className="text-white/70 text-xs font-medium mb-1">Receipt Preview</p>
                            <h3 className="text-3xl font-headline font-extrabold">${totalAmount.toFixed(2)}</h3>
                        </div>
                    </div>

                    <div className="p-8 flex-1 flex flex-col bg-white">
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-on-surface-variant font-medium">Student Name</span>
                                <span className="text-on-surface font-bold">Elena Rodriguez</span>
                            </div>
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-on-surface-variant font-medium">Payment Date</span>
                                <span className="text-on-surface font-bold">{new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-on-surface-variant font-medium">Method</span>
                                <span className="text-on-surface font-bold">{paymentMethod}</span>
                            </div>
                        </div>

                        <div className="border-t border-dashed border-outline-variant/30 my-4"></div>

                        <div className="space-y-3 mb-8">
                            {selectedInvoices.map((f) => (
                                <div key={f.id} className="flex justify-between items-center text-sm animate-in slide-in-from-top-1">
                                    <span className="text-on-surface-variant">{f.category}</span>
                                    <span className="text-on-surface font-semibold">${f.amount.toFixed(2)}</span>
                                </div>
                            ))}
                            {selectedInvoices.length === 0 && (
                                <div className="text-center py-4 text-on-surface-variant/40 text-xs italic">No fees selected</div>
                            )}
                        </div>

                        <div className="mt-auto">
                            <div className="flex justify-between items-center mb-6 pt-4 border-t border-surface-container">
                                <span className="font-bold text-on-surface">Total Amount</span>
                                <span className="font-headline font-black text-xl text-primary">${totalAmount.toFixed(2)}</span>
                            </div>
                            <p className="text-[10px] text-center text-on-surface-variant/60 italic">This is a digital preview. Official receipt will be generated after processing.</p>
                        </div>
                    </div>
                </Card>

                <Modal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} title="Search Student">
                    <div className="space-y-6">
                        <Input icon="search" placeholder="Enter Student Name or Admission ID" autoFocus />
                        <div className="space-y-2">
                            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">Recent Searches</p>
                            {[
                                { name: 'Elena Rodriguez', id: 'AC-2023-458', grade: '8-B' },
                                { name: 'Liam Wilson', id: 'AC-2023-112', grade: '10-A' },
                                { name: 'Sophia Chen', id: 'AC-2023-895', grade: '6-C' },
                            ].map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => setIsSearchOpen(false)}
                                    className="w-full p-4 rounded-xl flex items-center justify-between bg-surface-container-low hover:bg-surface-container transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">{s.name[0]}</div>
                                        <div className="text-left">
                                            <p className="font-bold text-sm text-on-surface">{s.name}</p>
                                            <p className="text-xs text-on-surface-variant">{s.id} • {s.grade}</p>
                                        </div>
                                    </div>
                                    <Icon name="chevron_right" className="text-on-surface-variant/40 group-hover:translate-x-1 transition-transform" />
                                </button>
                            ))}
                        </div>
                    </div>
                </Modal>

                <div className="flex flex-col gap-3">
                    {createPaymentMutation.isError && (
                        <ErrorState className="py-4" error={createPaymentMutation.error as ApiError} />
                    )}
                    <Button
                        className="w-full py-4 text-sm"
                        icon="print"
                        onClick={handleCreatePayment}
                        disabled={selectedInvoices.length === 0 || createPaymentMutation.isPending}
                    >
                        {createPaymentMutation.isPending ? 'Processing...' : 'Generate Receipt & Print'}
                    </Button>
                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="surface" className="text-xs" icon="save">Save as Draft</Button>
                        <Button variant="surface" className="text-xs" icon="mail">Email PDF</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

