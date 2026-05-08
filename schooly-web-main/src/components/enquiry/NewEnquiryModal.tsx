import { useMemo, useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export type EnquiryStatus = 'Active' | 'Converted' | 'Passive' | 'Lost';
export type EnquirySource = 'Website' | 'Referral' | 'Social Media' | 'Walk-in';

export type NewEnquiryPayload = {
    studentName: string;
    parentName: string;
    phone: string;
    source: EnquirySource;
    status: EnquiryStatus;
    followUp: string;
    notes: string;
};

interface NewEnquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (payload: NewEnquiryPayload) => void;
}

const defaultForm: NewEnquiryPayload = {
    studentName: '',
    parentName: '',
    phone: '',
    source: 'Website',
    status: 'Active',
    followUp: '',
    notes: '',
};

export function NewEnquiryModal({ isOpen, onClose, onCreate }: NewEnquiryModalProps) {
    const [form, setForm] = useState<NewEnquiryPayload>(defaultForm);

    const errors = useMemo(() => {
        return {
            studentName: form.studentName.trim() ? '' : 'Student name is required.',
            parentName: form.parentName.trim() ? '' : 'Parent name is required.',
            phone: /^\+?[\d\s()-]{8,20}$/.test(form.phone.trim()) ? '' : 'Enter a valid phone number.',
        };
    }, [form.parentName, form.phone, form.studentName]);

    const hasError = Boolean(errors.studentName || errors.parentName || errors.phone);

    const update = <K extends keyof NewEnquiryPayload>(key: K, value: NewEnquiryPayload[K]) => {
        setForm((previous) => ({ ...previous, [key]: value }));
    };

    const handleClose = () => {
        setForm(defaultForm);
        onClose();
    };

    const handleCreate = () => {
        if (hasError) {
            return;
        }
        onCreate(form);
        setForm(defaultForm);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title="Create New Enquiry"
            size="lg"
            footer={
                <>
                    <Button variant="surface" onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleCreate} icon="check_circle">Create Enquiry</Button>
                </>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Student Name"
                    placeholder="Enter student name"
                    value={form.studentName}
                    error={errors.studentName}
                    onChange={(event) => update('studentName', event.target.value)}
                    required
                />
                <Input
                    label="Parent Name"
                    placeholder="Enter parent/guardian name"
                    value={form.parentName}
                    error={errors.parentName}
                    onChange={(event) => update('parentName', event.target.value)}
                    required
                />
                <Input
                    label="Phone Number"
                    placeholder="+1 000 000 0000"
                    value={form.phone}
                    error={errors.phone}
                    onChange={(event) => update('phone', event.target.value)}
                    required
                />
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-on-surface ml-1">Follow-up Date</label>
                    <input
                        type="date"
                        className="w-full bg-surface-container-low border-none rounded-md px-5 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                        value={form.followUp}
                        onChange={(event) => update('followUp', event.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-on-surface ml-1">Source</label>
                    <select
                        className="w-full bg-surface-container-low border-none rounded-md px-5 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                        value={form.source}
                        onChange={(event) => update('source', event.target.value as EnquirySource)}
                    >
                        <option value="Website">Website</option>
                        <option value="Referral">Referral</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Walk-in">Walk-in</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-on-surface ml-1">Status</label>
                    <select
                        className="w-full bg-surface-container-low border-none rounded-md px-5 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                        value={form.status}
                        onChange={(event) => update('status', event.target.value as EnquiryStatus)}
                    >
                        <option value="Active">Active</option>
                        <option value="Converted">Converted</option>
                        <option value="Passive">Passive</option>
                        <option value="Lost">Lost</option>
                    </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                    <label className="block text-sm font-bold text-on-surface ml-1">Notes</label>
                    <textarea
                        rows={4}
                        className="w-full bg-surface-container-low border-none rounded-md px-5 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all resize-none"
                        placeholder="Optional notes for front office follow-up"
                        value={form.notes}
                        onChange={(event) => update('notes', event.target.value)}
                    />
                </div>
            </div>
        </Modal>
    );
}
