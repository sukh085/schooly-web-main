import { useState } from "react";

interface Division {
  id: string;
  name: string;
  from: number;
  to: number;
  description: string;
  color: string;
}

const initialDivisions: Division[] = [
  { id: "1", name: "Distinction", from: 80, to: 100, description: "Exceptional performance...", color: "#10b981" },
  { id: "2", name: "First Division", from: 69, to: 79, description: "Consistently...", color: "#6366f1" },
  { id: "3", name: "Second Division", from: 45, to: 58, description: "Satisfactory...", color: "#f59e0b" },
  { id: "4", name: "Pass", from: 33, to: 44, description: "Minimum...", color: "#ef4444" },
];

export default function DivisionSetup() {
  const [divisions, setDivisions] = useState<Division[]>(initialDivisions);
  const [divName, setDivName] = useState("");
  const [from, setFrom] = useState("60");
  const [to, setTo] = useState("100");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  const resetForm = () => {
    setDivName(""); setFrom("60"); setTo("100"); setDescription(""); setEditId(null);
  };

  const handleCreate = () => {
    if (!divName.trim()) return;
    if (editId) {
      setDivisions((d) => d.map((div) => div.id === editId ? { ...div, name: divName, from: parseInt(from), to: parseInt(to), description } : div));
    } else {
      const colors = ["#06b6d4", "#8b5cf6", "#f97316", "#14b8a6"];
      setDivisions((d) => [...d, { id: String(Date.now()), name: divName, from: parseInt(from) || 0, to: parseInt(to) || 100, description, color: colors[d.length % colors.length] }]);
    }
    resetForm();
  };

  const handleEdit = (div: Division) => {
    setEditId(div.id); setDivName(div.name); setFrom(String(div.from)); setTo(String(div.to)); setDescription(div.description);
  };

  const handleDelete = (id: string) => setDivisions((d) => d.filter((div) => div.id !== id));

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8 font-sans">
      {/* Page header */}
      <div className="mb-7">
        <p className="text-[10px] font-bold tracking-widest text-indigo-500 uppercase mb-1">Configuration</p>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Division Setup</h1>
        <p className="text-sm text-slate-400 mt-1.5 max-w-lg leading-relaxed">
          Define the performance thresholds and nomenclature for academic divisions. These settings will dynamically affect report card generation.
        </p>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Left — Add New Division */}
        <div className="col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            {/* Card header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h2 className="text-sm font-bold text-slate-800">{editId ? "Edit Division" : "Add New Division"}</h2>
            </div>

            {/* Division Name */}
            <div className="mb-4">
              <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block mb-1.5">Division Name</label>
              <input
                value={divName}
                onChange={(e) => setDivName(e.target.value)}
                placeholder="e.g. First Division"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
            </div>

            {/* % From / % To */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block mb-1.5">% From</label>
                <div className="relative">
                  <input
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    type="number"
                    min={0} max={100}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-semibold">%</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block mb-1.5">% To</label>
                <div className="relative">
                  <input
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    type="number"
                    min={0} max={100}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-semibold">%</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block mb-1.5">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Define the criteria or honors associated with this division..."
                rows={3}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 placeholder-slate-300 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              {editId && (
                <button
                  onClick={resetForm}
                  className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              )}
              <button
                onClick={handleCreate}
                className="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-sm"
              >
                {editId ? "Update Division" : "Create Division"}
              </button>
            </div>
          </div>
        </div>

        {/* Right — Existing Divisions */}
        <div className="col-span-3 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-800">Existing Divisions</h2>
              <span className="text-[10px] font-bold tracking-widest bg-indigo-600 text-white px-2.5 py-1 rounded-full uppercase">
                {divisions.length} Records
              </span>
            </div>

            {/* Column headers */}
            <div className="grid grid-cols-12 px-6 py-3 bg-slate-50 border-b border-slate-100 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
              <div className="col-span-3">Division Name</div>
              <div className="col-span-3">Range</div>
              <div className="col-span-4">Description</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>

            {/* Rows */}
            {divisions.length === 0 && (
              <div className="px-6 py-10 text-center text-sm text-slate-400">No divisions yet. Create one.</div>
            )}
            {divisions.map((div, i) => (
              <div
                key={div.id}
                className={`grid grid-cols-12 px-6 py-4 items-center ${i < divisions.length - 1 ? "border-b border-slate-100" : ""} hover:bg-slate-50/60 transition-colors`}
              >
                {/* Name + color bar */}
                <div className="col-span-3 flex items-center gap-3">
                  <div className="w-1 h-8 rounded-full shrink-0" style={{ backgroundColor: div.color }}></div>
                  <span className="text-sm font-bold text-slate-700">{div.name}</span>
                </div>

                {/* Range pill */}
                <div className="col-span-3">
                  <div className="inline-flex flex-col items-start gap-0.5">
                    <div
                      className="px-3 py-0.5 rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: div.color }}
                    >
                      {div.to}%
                    </div>
                    <div
                      className="px-3 py-0.5 rounded-full text-xs font-bold text-white opacity-70"
                      style={{ backgroundColor: div.color }}
                    >
                      {div.from}%
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="col-span-4 text-xs text-slate-400 truncate pr-2">{div.description || "—"}</div>

                {/* Actions */}
                <div className="col-span-2 flex justify-end items-center gap-2">
                  <button
                    onClick={() => handleEdit(div)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(div.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            {/* Footer link */}
            <div className="px-6 py-3 border-t border-slate-100 flex justify-center">
              <button className="flex items-center gap-1.5 text-xs text-indigo-500 font-semibold hover:text-indigo-700 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                View All Grade Parameters
              </button>
            </div>
          </div>

          {/* Administrative Note */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700 mb-1">Administrative Note</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Changes made to divisions will automatically update all pending report card drafts. Confirmed transcripts will remain unaffected to maintain historical integrity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}