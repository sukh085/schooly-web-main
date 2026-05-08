import { useState, useEffect } from "react";

interface Term {
  id: string;
  label: string;
  name: string;
  sub: string;
  startDate: string;
  endDate: string;
  publishDate: string;
  status: "Active" | "Scheduled" | "Archived";
}

const initialTerms: Term[] = [
  {
    id: "T1",
    label: "T1",
    name: "First Term Examination",
    sub: "Main Academic Session",
    startDate: "Apr 01, 2024",
    endDate: "Sep 30, 2024",
    publishDate: "Oct 15, 2024",
    status: "Active",
  },
  {
    id: "T2",
    label: "T2",
    name: "Second Term Examination",
    sub: "Main Academic Session",
    startDate: "Oct 01, 2024",
    endDate: "Mar 31, 2025",
    publishDate: "Apr 10, 2025",
    status: "Scheduled",
  },
];

const statusStyle: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Scheduled: "bg-slate-100 text-slate-600 border border-slate-200",
  Archived: "bg-red-50 text-red-600 border border-red-200",
};

export default function TermSetup() {
  const [terms, setTerms] = useState<Term[]>(initialTerms);
  const [termName, setTermName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [toast, setToast] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const handleSave = () => {
    if (!termName.trim()) return;
    const newTerm: Term = {
      id: `T${terms.length + 1}`,
      label: `T${terms.length + 1}`,
      name: termName,
      sub: "Main Academic Session",
      startDate: startDate || "—",
      endDate: endDate || "—",
      publishDate: publishDate || "—",
      status: "Scheduled",
    };
    setTerms([...terms, newTerm]);
    setTermName("");
    setStartDate("");
    setEndDate("");
    setPublishDate("");
    showToast();
  };

  const handleDelete = (id: string) => {
    setTerms(terms.filter((t) => t.id !== id));
    setOpenMenu(null);
  };

  useEffect(() => {
    const close = () => setOpenMenu(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  return (
    <div className="min-h-screen  font-sans relative">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-4xl font-black text-indigo-800 tracking-tight">Term Setup</h1>
        <p className="text-sm text-slate-500 mt-0.5">Configure academic terms and grading periods for the current session.</p>
      </div>

      {/* Top section */}
      <div className="grid grid-cols-3 gap-5 mb-6">
        {/* Configuration Details */}
        <div className="col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-sm font-bold text-slate-700">Configuration Details</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Term Name</label>
              <input
                value={termName}
                onChange={(e) => setTermName(e.target.value)}
                placeholder="e.g. First Semester 2024"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Result Publish Date</label>
              <input
                type="date"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <button className="px-5 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
              Edit
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Save Term
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Setup Guide */}
          <div className="bg-indigo-700 rounded-2xl p-5 text-white flex-1">
            <h3 className="font-bold text-sm mb-2">Setup Guide</h3>
            <p className="text-indigo-200 text-xs leading-relaxed">
              Terms define the parent container for all examinations. Ensure your dates do not overlap with existing terms.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
              <span className="text-xs text-indigo-100 font-medium">Academic Session 2024-25</span>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">Active Terms</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-indigo-600">
                {String(terms.filter((t) => t.status === "Active").length).padStart(2, "0")}
              </span>
              <span className="text-sm text-slate-400 font-medium">Total</span>
            </div>
            <div className="flex items-center gap-1.5 mt-3">
              <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-xs text-emerald-600 font-semibold">System Healthy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Terms table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-bold text-slate-800">Existing Terms</h2>
            <span className="text-xs font-semibold text-indigo-700 bg-slate-300 px-2 py-0.5 rounded-full">
              {terms.length} Records
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
              </svg>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-12 px-6 py-3  bg-slate-200 rounded-full">
          <div className="col-span-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Term Name</div>
          <div className="col-span-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Duration</div>
          <div className="col-span-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Publish Date</div>
          <div className="col-span-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Status</div>
          <div className="col-span-1 text-[10px] font-bold tracking-widest text-slate-400 uppercase text-right">Actions</div>
        </div>

        {/* Rows */}
        {terms.length === 0 && (
          <div className="px-6 py-10 text-center text-md text-slate-400">No terms found. Add one above.</div>
        )}
        {terms.map((term, i) => (
          <div
            key={term.id}
            className={`grid grid-cols-12 px-6 py-4 items-center ${i < terms.length - 1 ? "border-b border-slate-100" : ""} hover:bg-slate-50 transition-colors`}
          >
            <div className="col-span-4 flex items-center gap-3">
              <span className="w-7 h-7 rounded-md bg-indigo-100 text-indigo-700 text-[10px] font-black flex items-center justify-center shrink-0">
                {term.label}
              </span>
              <div>
                <p className="text-md font-semibold text-slate-700">{term.name}</p>
                <p className="text-md text-slate-400">{term.sub}</p>
              </div>
            </div>
            <div className="col-span-3">
              <div className="flex items-center gap-1 text-md text-slate-600 font-medium">
                <span>{term.startDate}</span>
                <span className="text-slate-300">→</span>
                <span>{term.endDate}</span>
              </div>
            </div>
            <div className="col-span-2 text-md text-slate-600 font-medium">{term.publishDate}</div>
            <div className="col-span-2">
              <span className={`inline-flex px-2.5 py-1 rounded-full text-md font-semibold ${statusStyle[term.status]}`}>
                {term.status}
              </span>
            </div>
            <div className="col-span-1 flex justify-end relative">
              <button
                onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === term.id ? null : term.id); }}
                className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                </svg>
              </button>
              {openMenu === term.id && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 top-8 z-10 bg-white rounded-xl shadow-xl border border-slate-200 w-36 py-1 text-sm"
                >
                  <button className="w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-50 font-medium">Edit</button>
                  <button
                    onClick={() => handleDelete(term.id)}
                    className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 font-medium"
                  >
                    Delete
                  </button>
                </div>
              )}
            
            </div>
          </div>
        ))}
        
      </div>
      <button
  type="button"
  className="fixed bottom-8 right-8 flex items-center gap-3 bg-indigo-900 text-white px-6 py-4 rounded-xl shadow-2xl z-50 transition-transform duration-300 hover:scale-105 active:scale-95"
>
  <span
    className="material-symbols-outlined text-emerald-400"
    style={{ fontVariationSettings: "'FILL' 1" }}
  >
    check_circle
  </span>

  <div className="text-left">
    <p className="font-semibold text-sm">Data Autosaved</p>
    <p className="text-xs text-indigo-200">System is synchronized</p>
  </div>
</button>
      {/* Toast */}
      <div
        className={`fixed bottom-6 right-6 flex items-center gap-3 bg-slate-800 text-white px-4 py-3 rounded-xl shadow-xl transition-all duration-500 ${
          toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold">Data Autosaved</p>
          <p className="text-[11px] text-slate-400">System is synchronized</p>
        </div>
      </div>
    </div>
  );
}