import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

type FlatForm = {
    firstName: string; lastName: string; dob: string; gender: string; aadhaar: string;
    parentName: string; parentPhone: string; parentEmail: string; relation: string;
    motherName: string; motherPhone: string; sameAsFather: boolean;
    previousSchool: string; lastGradeAttended: string; transferCertificateNo: string;
    pincode: string; city: string; state: string;
};

type StructuredForm = {
    studentInfo: { firstName: string; lastName: string; dob: string; gender: string; aadhaar: string };
    parentInfo: { parentName: string; parentPhone: string; parentEmail: string; relation: string; motherName: string; motherPhone: string; sameAsFather: boolean };
    addressInfo: { pincode: string; city: string; state: string };
    academicInfo: { previousSchool: string; lastGradeAttended: string; transferCertificateNo: string };
    admissionInfo: Record<string, string>;
    medicalInfo: Record<string, string>;
    transportInfo: Record<string, string>;
    documents: { type: string; uploaded: boolean; verified: boolean; fileName?: string }[];
    fees: Record<string, string>;
};

const DRAFT_KEY = 'student_admission_form_draft_v2';
const WAIT_MS = 2500;

const defaults = (): StructuredForm => ({
    studentInfo: { firstName: '', lastName: '', dob: '', gender: '', aadhaar: '' },
    parentInfo: { parentName: '', parentPhone: '', parentEmail: '', relation: '', motherName: '', motherPhone: '', sameAsFather: false },
    addressInfo: { pincode: '', city: '', state: '' },
    academicInfo: { previousSchool: '', lastGradeAttended: '', transferCertificateNo: '' },
    admissionInfo: {}, medicalInfo: {}, transportInfo: {},
    documents: [
        { type: 'birth_certificate', uploaded: false, verified: false },
        { type: 'aadhaar_card', uploaded: false, verified: false },
        { type: 'transfer_certificate', uploaded: false, verified: false },
    ],
    fees: {},
});

const toFlat = (s: StructuredForm): FlatForm => ({
    firstName: s.studentInfo.firstName, lastName: s.studentInfo.lastName, dob: s.studentInfo.dob, gender: s.studentInfo.gender, aadhaar: s.studentInfo.aadhaar,
    parentName: s.parentInfo.parentName, parentPhone: s.parentInfo.parentPhone, parentEmail: s.parentInfo.parentEmail, relation: s.parentInfo.relation,
    motherName: s.parentInfo.motherName, motherPhone: s.parentInfo.motherPhone, sameAsFather: s.parentInfo.sameAsFather,
    previousSchool: s.academicInfo.previousSchool, lastGradeAttended: s.academicInfo.lastGradeAttended, transferCertificateNo: s.academicInfo.transferCertificateNo,
    pincode: s.addressInfo.pincode, city: s.addressInfo.city, state: s.addressInfo.state,
});

const toStructured = (f: Partial<FlatForm>): StructuredForm => {
    const b = defaults();
    return {
        ...b,
        studentInfo: { ...b.studentInfo, firstName: f.firstName ?? '', lastName: f.lastName ?? '', dob: f.dob ?? '', gender: f.gender ?? '', aadhaar: f.aadhaar ?? '' },
        parentInfo: { ...b.parentInfo, parentName: f.parentName ?? '', parentPhone: f.parentPhone ?? '', parentEmail: f.parentEmail ?? '', relation: f.relation ?? '', motherName: f.motherName ?? '', motherPhone: f.motherPhone ?? '', sameAsFather: f.sameAsFather ?? false },
        addressInfo: { ...b.addressInfo, pincode: f.pincode ?? '', city: f.city ?? '', state: f.state ?? '' },
        academicInfo: { ...b.academicInfo, previousSchool: f.previousSchool ?? '', lastGradeAttended: f.lastGradeAttended ?? '', transferCertificateNo: f.transferCertificateNo ?? '' },
    };
};

const setValue = (s: StructuredForm, k: keyof FlatForm, v: string | boolean): StructuredForm => {
    if (k === 'firstName' || k === 'lastName' || k === 'dob' || k === 'gender' || k === 'aadhaar') return { ...s, studentInfo: { ...s.studentInfo, [k]: v } };
    if (k === 'parentName' || k === 'parentPhone' || k === 'parentEmail' || k === 'relation' || k === 'motherName' || k === 'motherPhone' || k === 'sameAsFather') return { ...s, parentInfo: { ...s.parentInfo, [k]: v } };
    if (k === 'previousSchool' || k === 'lastGradeAttended' || k === 'transferCertificateNo') return { ...s, academicInfo: { ...s.academicInfo, [k]: v } };
    return { ...s, addressInfo: { ...s.addressInfo, [k]: v } };
};

export function StudentAdmissionForm() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [data, setData] = useState<StructuredForm>(() => defaults());
    const [warnings, setWarnings] = useState<string[]>([]);
    const [duplicateWarning, setDuplicateWarning] = useState('');
    const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
    const [isLookup, setIsLookup] = useState(false);
    const [isPincodeLookup, setIsPincodeLookup] = useState(false);
    const dupCache = useRef(new Map<string, boolean>());
    const parentCache = useRef(new Map<string, Partial<FlatForm>>());
    const formRef = useRef<HTMLFormElement | null>(null);
    const fileRef = useRef<HTMLInputElement | null>(null);

    const formData = useMemo(() => toFlat(data), [data]);
    const steps = [
        { step: 1, label: 'Student Info', icon: 'person' },
        { step: 2, label: 'Parent/Guardian', icon: 'family_history' },
        { step: 3, label: 'Previous School', icon: 'history_edu' },
        { step: 4, label: 'Documents', icon: 'upload_file' },
    ];

    const setField = (key: keyof FlatForm, value: string | boolean) => setData((prev) => {
        let val = value;
        if (key === 'parentPhone' && typeof value === 'string') val = value.replace(/\D/g, '').slice(0, 10);
        if (key === 'aadhaar' && typeof value === 'string') val = value.replace(/\D/g, '').slice(0, 12);
        if (key === 'pincode' && typeof value === 'string') val = value.replace(/\D/g, '').slice(0, 6);
        return setValue(prev, key, val);
    });

    const errors = useMemo(() => {
        const e: Partial<Record<keyof FlatForm | 'gender', string>> = {};
        if (!formData.firstName.trim()) e.firstName = 'First name is required.';
        if (!formData.lastName.trim()) e.lastName = 'Last name is required.';
        if (!formData.dob.trim()) e.dob = 'Date of birth is required.';
        if (!formData.gender.trim()) e.gender = 'Gender is required.';
        if (!formData.parentName.trim()) e.parentName = 'Guardian name is required.';
        if (!formData.parentPhone.trim()) e.parentPhone = 'Phone number is required.';
        else if (!/^\d{10}$/.test(formData.parentPhone)) e.parentPhone = 'Phone number must be 10 digits.';
        if (formData.aadhaar && !/^\d{12}$/.test(formData.aadhaar)) e.aadhaar = 'Aadhaar must be 12 digits.';
        return e;
    }, [formData]);

    useEffect(() => {
        if (!data.parentInfo.sameAsFather) return;
        setData((prev) => ({ ...prev, parentInfo: { ...prev.parentInfo, motherName: prev.parentInfo.parentName, motherPhone: prev.parentInfo.parentPhone } }));
    }, [data.parentInfo.sameAsFather, data.parentInfo.parentName, data.parentInfo.parentPhone]);

    useEffect(() => {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (!raw) return;
        try {
            const parsed = JSON.parse(raw) as { structuredData?: StructuredForm; currentStep?: number } | StructuredForm | FlatForm;
            if ((parsed as { structuredData?: StructuredForm }).structuredData) {
                const wrap = parsed as { structuredData?: StructuredForm; currentStep?: number };
                if (wrap.structuredData) setData(wrap.structuredData);
                if (wrap.currentStep && wrap.currentStep >= 1 && wrap.currentStep <= 4) setCurrentStep(wrap.currentStep);
                return;
            }
            if ((parsed as StructuredForm).studentInfo) { setData(parsed as StructuredForm); return; }
            setData(toStructured(parsed as Partial<FlatForm>));
        } catch { /* ignore bad drafts */ }
    }, []);

    useEffect(() => {
        const t = window.setTimeout(() => {
            localStorage.setItem(DRAFT_KEY, JSON.stringify({ structuredData: data, currentStep, savedAt: new Date().toISOString() }));
            setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }, WAIT_MS);
        return () => window.clearTimeout(t);
    }, [data, currentStep]);

    useEffect(() => {
        const phone = formData.parentPhone;
        if (!/^\d{10}$/.test(phone)) { setDuplicateWarning(''); return; }
        const t = window.setTimeout(async () => {
            if (dupCache.current.has(phone)) { setDuplicateWarning(dupCache.current.get(phone) ? 'Possible duplicate record with this phone number.' : ''); return; }
            try {
                const r = await fetch(`/api/students/duplicate-check?phone=${encodeURIComponent(phone)}`);
                if (!r.ok) return;
                const p = await r.json() as { exists?: boolean; data?: { exists?: boolean } };
                const exists = Boolean(p.exists ?? p.data?.exists);
                dupCache.current.set(phone, exists);
                setDuplicateWarning(exists ? 'Possible duplicate record with this phone number.' : '');
            } catch { /* optional */ }
        }, 600);
        return () => window.clearTimeout(t);
    }, [formData.parentPhone]);

    useEffect(() => {
        const phone = formData.parentPhone;
        if (!/^\d{10}$/.test(phone)) return;
        const t = window.setTimeout(async () => {
            const c = parentCache.current.get(phone);
            if (c) {
                if (!formData.parentName && c.parentName) setField('parentName', c.parentName);
                if (!formData.parentEmail && c.parentEmail) setField('parentEmail', c.parentEmail);
                if (!formData.relation && c.relation) setField('relation', c.relation);
                return;
            }
            try {
                setIsLookup(true);
                const r = await fetch(`/api/parents/by-phone?phone=${encodeURIComponent(phone)}`);
                if (!r.ok) return;
                const p = await r.json() as Partial<FlatForm> | { data?: Partial<FlatForm> };
                const parent: Partial<FlatForm> =
                    (typeof p === 'object' && p !== null && 'data' in p ? p.data : (p as Partial<FlatForm>)) ?? {};
                parentCache.current.set(phone, parent);
                if (!formData.parentName && parent.parentName) setField('parentName', parent.parentName);
                if (!formData.parentEmail && parent.parentEmail) setField('parentEmail', parent.parentEmail);
                if (!formData.relation && parent.relation) setField('relation', parent.relation);
            } catch { /* optional */ } finally { setIsLookup(false); }
        }, 600);
        return () => window.clearTimeout(t);
    }, [formData.parentPhone, formData.parentName, formData.parentEmail, formData.relation]);

    useEffect(() => {
        if (!/^\d{6}$/.test(formData.pincode)) return;
        const t = window.setTimeout(async () => {
            try {
                setIsPincodeLookup(true);
                const r = await fetch(`/api/location/pincode/${encodeURIComponent(formData.pincode)}`);
                if (!r.ok) return;
                const p = await r.json() as { city?: string; state?: string; data?: { city?: string; state?: string } };
                const city = p.city ?? p.data?.city;
                const state = p.state ?? p.data?.state;
                if (city && !formData.city) setField('city', city);
                if (state && !formData.state) setField('state', state);
            } catch { /* optional */ } finally { setIsPincodeLookup(false); }
        }, 600);
        return () => window.clearTimeout(t);
    }, [formData.pincode, formData.city, formData.state]);

    const onEnterNext = (e: React.KeyboardEvent<HTMLFormElement>) => {
        if (e.key !== 'Enter' || e.shiftKey) return;
        const target = e.target;
        if (!(target instanceof HTMLElement) || target.tagName === 'TEXTAREA') return;
        e.preventDefault();
        const root = formRef.current; if (!root) return;
        const focusable = Array.from(root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input:not([type=\"hidden\"]):not([disabled]), select:not([disabled]), textarea:not([disabled])')).filter(el => el.offsetParent !== null);
        const i = focusable.indexOf(target as HTMLInputElement);
        if (i >= 0 && i < focusable.length - 1) focusable[i + 1].focus();
        else if (currentStep < 4) setCurrentStep((s) => Math.min(s + 1, 4));
    };

    const saveDraftNow = () => {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ structuredData: data, currentStep, savedAt: new Date().toISOString() }));
        setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };

    const resetForm = () => { setData(defaults()); setCurrentStep(1); setWarnings([]); setDuplicateWarning(''); localStorage.removeItem(DRAFT_KEY); };
    const complete = () => {
        const misses = [
            !formData.firstName && 'First Name', !formData.lastName && 'Last Name', !formData.dob && 'Date of Birth',
            !formData.gender && 'Gender', !formData.parentName && 'Guardian Name', !formData.parentPhone && 'Phone Number',
        ].filter(Boolean) as string[];
        setWarnings(misses.length ? [`Missing critical fields: ${misses.join(', ')}. You can still proceed.`] : []);
        navigate('/dashboard/students');
    };

    const onBrowse = () => fileRef.current?.click();
    const onDoc = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]; if (!f) return;
        setData((prev) => ({ ...prev, documents: prev.documents.map((d) => d.type === 'birth_certificate' ? { ...d, uploaded: true, fileName: f.name } : d) }));
    };
    const birthDoc = data.documents.find((d) => d.type === 'birth_certificate');

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight mb-2">New Admission</h2>
                    <p className="text-on-surface-variant flex items-center gap-2"><Icon name="info" className="text-sm" />Admission Number is auto-generated: <span className="font-bold text-primary">ADM-2024-0892</span></p>
                </div>
                <div className="flex gap-3"><Button type="button" variant="surface" icon="drafts" onClick={saveDraftNow}>Save as Draft</Button></div>
            </div>

            <div className="mb-12 relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-container -translate-y-1/2 rounded-full"></div>
                <div className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 rounded-full transition-all duration-500" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
                <div className="relative flex justify-between">{steps.map((s) => <div key={s.step} className="flex flex-col items-center gap-3"><div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 border-background transition-all duration-500 ${currentStep >= s.step ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-surface-container-highest text-on-surface-variant'}`}><Icon name={s.icon} className="text-xl" /></div><span className={`text-sm font-headline transition-colors ${currentStep >= s.step ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>{s.label}</span></div>)}</div>
            </div>

            <Card className="p-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary opacity-80"></div>
                <form ref={formRef} className="space-y-10" onKeyDown={onEnterNext} onSubmit={(e) => e.preventDefault()}>
                    <div className="flex items-center gap-8 pb-8 border-b border-surface-container">
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-xl bg-surface-container-low border-2 border-dashed border-outline-variant flex flex-col items-center justify-center text-on-surface-variant overflow-hidden group-hover:bg-surface-container transition-all cursor-pointer"><Icon name="add_a_photo" className="text-4xl mb-1" /><span className="text-[10px] font-bold uppercase tracking-widest">Upload Photo</span></div>
                            <Button type="button" size="icon" className="absolute -bottom-2 -right-2 w-8 h-8 shadow-lg" icon="edit" />
                        </div>
                        <div className="flex-1"><h3 className="text-lg font-bold font-headline mb-1">Student Photograph</h3><p className="text-sm text-on-surface-variant max-w-md">Please upload a clear, front-facing passport size photo. Supported formats: JPG, PNG. Max size: 2MB.</p></div>
                    </div>

                    {currentStep === 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 animate-in slide-in-from-right-4 duration-300">
                            <Input id="firstName" label="First Name" placeholder="e.g. Alexander" required value={formData.firstName} error={errors.firstName} onChange={e => setField('firstName', e.target.value)} />
                            <Input id="lastName" label="Last Name" placeholder="e.g. Hamilton" required value={formData.lastName} error={errors.lastName} onChange={e => setField('lastName', e.target.value)} />
                            <Input id="dob" label="Date of Birth" type="date" required value={formData.dob} error={errors.dob} onChange={e => setField('dob', e.target.value)} />
                            <Input id="aadhaar" label="Aadhaar Number" placeholder="12-digit Aadhaar" value={formData.aadhaar} error={errors.aadhaar} onChange={e => setField('aadhaar', e.target.value)} />
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-on-surface ml-1">Gender <span className="text-error">*</span></label>
                                <div className="flex gap-4">{['Male', 'Female', 'Other'].map((g) => <label key={g} className="flex-1 cursor-pointer"><input className="peer hidden" name="gender" type="radio" checked={formData.gender === g} onChange={() => setField('gender', g)} /><div className="w-full py-4 text-center rounded-md bg-surface-container-low peer-checked:bg-primary peer-checked:text-white font-bold transition-all">{g}</div></label>)}</div>
                                {errors.gender && <p className="text-xs font-bold text-error ml-1">{errors.gender}</p>}
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 animate-in slide-in-from-right-4 duration-300">
                            <Input id="parentName" label="Guardian Name" placeholder="Full Name" required value={formData.parentName} error={errors.parentName} onChange={e => setField('parentName', e.target.value)} />
                            <Input id="parentPhone" label="Phone Number" placeholder="+1 (555) 000-0000" required value={formData.parentPhone} error={errors.parentPhone} onChange={e => setField('parentPhone', e.target.value)} />
                            <Input id="parentEmail" label="Email Address" type="email" placeholder="guardian@example.com" value={formData.parentEmail} onChange={e => setField('parentEmail', e.target.value)} />
                            <Input id="relation" label="Relation" placeholder="e.g. Father" value={formData.relation} onChange={e => setField('relation', e.target.value)} />
                            <label className="md:col-span-2 inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant"><input type="checkbox" checked={formData.sameAsFather} onChange={(e) => setField('sameAsFather', e.target.checked)} />Same as Father (for mother details)</label>
                            <Input id="motherName" label="Mother Name" placeholder="Full Name" value={formData.motherName} onChange={e => setField('motherName', e.target.value)} disabled={formData.sameAsFather} />
                            <Input id="motherPhone" label="Mother Phone Number" placeholder="10-digit mobile" value={formData.motherPhone} onChange={e => setField('motherPhone', e.target.value)} disabled={formData.sameAsFather} />
                            {(isLookup || duplicateWarning) && <div className="md:col-span-2 space-y-1">{isLookup && <p className="text-xs font-bold text-on-surface-variant ml-1">Checking previous parent data...</p>}{duplicateWarning && <p className="text-xs font-bold text-error ml-1">{duplicateWarning}</p>}</div>}
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 animate-in slide-in-from-right-4 duration-300">
                            <Input id="previousSchool" label="Previous School Name" placeholder="Enter school name" value={formData.previousSchool} onChange={e => setField('previousSchool', e.target.value)} />
                            <Input id="lastGradeAttended" label="Last Grade Attended" placeholder="e.g. Grade 7" value={formData.lastGradeAttended} onChange={e => setField('lastGradeAttended', e.target.value)} />
                            <Input id="transferCertificateNo" label="Transfer Certificate No." placeholder="TC-XXXXX" value={formData.transferCertificateNo} onChange={e => setField('transferCertificateNo', e.target.value)} />
                            <Input id="pincode" label="Pincode" placeholder="6-digit pincode" value={formData.pincode} onChange={e => setField('pincode', e.target.value)} />
                            <Input id="city" label="City" placeholder="Auto-filled from pincode" value={formData.city} onChange={e => setField('city', e.target.value)} />
                            <Input id="state" label="State" placeholder="Auto-filled from pincode" value={formData.state} onChange={e => setField('state', e.target.value)} />
                            {isPincodeLookup && <p className="md:col-span-2 text-xs font-bold text-on-surface-variant ml-1">Resolving city/state from pincode...</p>}
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <input ref={fileRef} type="file" className="hidden" onChange={onDoc} />
                            <div className="p-10 border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center text-on-surface-variant bg-surface-container-lowest">
                                <Icon name="cloud_upload" className="text-5xl mb-4" />
                                <p className="font-bold">Upload Identity Proof</p>
                                <p className="text-xs opacity-60 mt-1">Aadhar Card, Passport, or Birth Certificate</p>
                                <Button type="button" className="mt-6" variant="surface" size="sm" onClick={onBrowse}>Browse Files</Button>
                                {birthDoc?.uploaded && <p className="text-xs font-bold text-primary mt-3">Uploaded: {birthDoc.fileName ?? 'Document attached'}</p>}
                            </div>
                        </div>
                    )}

                    {warnings.length > 0 && <div className="rounded-md bg-error-container/20 border border-error/20 p-4 space-y-1">{warnings.map((w) => <p key={w} className="text-xs font-bold text-error">{w}</p>)}</div>}

                    <div className="flex items-center justify-between pt-10 border-t border-surface-container">
                        <Button type="button" variant="ghost" icon="arrow_back" onClick={currentStep === 1 ? () => navigate('/dashboard/students') : () => setCurrentStep((s) => Math.max(s - 1, 1))}>{currentStep === 1 ? 'Return to Student List' : 'Previous Step'}</Button>
                        <div className="flex gap-4">
                            <Button type="button" variant="surface" onClick={resetForm}>Reset</Button>
                            <Button type="button" icon={currentStep === 4 ? 'check_circle' : 'arrow_forward'} iconPosition="right" onClick={currentStep === 4 ? complete : () => setCurrentStep((s) => Math.min(s + 1, 4))}>{currentStep === 4 ? 'Complete Enrollment' : 'Save & Next'}</Button>
                        </div>
                    </div>
                </form>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                <Card className="p-6 flex flex-col justify-between bg-surface-container-low border-none">
                    <div><span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Session Capacity</span><h4 className="text-2xl font-extrabold mt-1">84% Full</h4></div>
                    <div className="mt-4 w-full bg-surface-container rounded-full h-2"><div className="bg-tertiary w-[84%] h-full rounded-full"></div></div>
                    <p className="text-[10px] text-on-surface-variant mt-2">Only 12 seats remaining for Grade 1</p>
                </Card>
                <Card className="p-6 flex items-center gap-4 bg-surface-container-low border-none">
                    <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center"><Icon name="new_releases" /></div>
                    <div><span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Last Admission</span><p className="font-bold text-sm truncate">Marcus Aurelius</p><p className="text-[10px] text-on-surface-variant">2 minutes ago</p></div>
                </Card>
                <Card className="p-6 flex items-center gap-4 bg-surface-container-low border-none">
                    <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed-variant flex items-center justify-center"><Icon name="assignment_turned_in" /></div>
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Status</span>
                        <p className="font-bold text-sm">Draft Auto-saved</p>
                        <p className="text-[10px] text-on-surface-variant">Last saved at {lastSavedAt ?? '--:--'}{isPincodeLookup ? ' - Resolving pincode...' : ''}</p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
