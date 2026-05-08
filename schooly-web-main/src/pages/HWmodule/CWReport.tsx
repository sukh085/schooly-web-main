import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Search,
  Download,
  Printer,
  SlidersHorizontal,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CWStatus = "Completed" | "Incomplete" | "Late";

interface CWStudent {
  id: number;
  initials: string;
  avatarBg: string;
  avatarText: string;
  name: string;
  studentId: string;
  submissionDate: string;
  status: CWStatus;
  remarks: string | null;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const cwStudents: CWStudent[] = [
  {
    id: 1,
    initials: "AW",
    avatarBg: "bg-indigo-500",
    avatarText: "text-white",
    name: "Alexander Wright",
    studentId: "ID: #CTU-1021",
    submissionDate: "Oct 24, 2023",
    status: "Completed",
    remarks: "Exceptional understanding of…",
  },
  {
    id: 2,
    initials: "SM",
    avatarBg: "bg-orange-400",
    avatarText: "text-white",
    name: "Sophia Martinez",
    studentId: "ID: #CTU-3411",
    submissionDate: "Oct 25, 2023",
    status: "Incomplete",
    remarks: null,
  },
  {
    id: 3,
    initials: "JW",
    avatarBg: "bg-blue-400",
    avatarText: "text-white",
    name: "James Wilson",
    studentId: "ID: #CTU-2218",
    submissionDate: "Oct 26, 2023",
    status: "Late",
    remarks: "Good effort, but missing the c…",
  },
  {
    id: 4,
    initials: "ER",
    avatarBg: "bg-purple-500",
    avatarText: "text-white",
    name: "Elena Rodriguez",
    studentId: "ID: #CTU-2022",
    submissionDate: "Oct 24, 2023",
    status: "Completed",
    remarks: "Perfect score. Creative appr…",
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: CWStatus }) {
  if (status === "Completed")
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-green-50 text-green-600 border border-green-100">
        <CheckCircle2 className="w-3 h-3" />
        Completed
      </span>
    );
  if (status === "Incomplete")
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-red-50 text-red-500 border border-red-100">
        <XCircle className="w-3 h-3" />
        Incomplete
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-purple-200 text-purple-700 border border-amber-100">
      <Clock className="w-3 h-3" />
      Late
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CWReport() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Top Row: Header + Quick Stats ── */}
      <div className="flex items-start justify-between mb-5 flex-wrap gap-4">
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">
              Projects
            </span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-indigo-600 font-semibold">CW Evaluation</span>
          </div>
          <h1 className="text-[28px] font-bold text-[#1e1e2d]">
            CW Evaluation Report
          </h1>
        </div>

        {/* Quick Stat Pills */}
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-2xl px-5 py-3 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] text-center">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
              Avg. Completion
            </p>
            <p className="text-[22px] font-black text-[var(--color-primary)] tracking-tight leading-none">
              84.2%
            </p>
          </div>
          <div className="bg-white rounded-2xl px-5 py-3 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] text-center">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
              Pending Review
            </p>
            <p className="text-[22px] font-black text-[var(--color-primary)] tracking-tight leading-none">
              12
            </p>
          </div>
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <div className="bg-white rounded-2xl px-5 py-3 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] mb-6 flex flex-wrap items-center gap-3">
        {/* Grade */}
        <div className="flex items-center gap-1.5 bg-slate-200 border border-gray-200 rounded-xl px-3 py-2 cursor-pointer hover:border-indigo-300 transition-colors">
          <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />
          <select className="appearance-none bg-transparent text-gray-700 text-sm outline-none cursor-pointer pr-5">
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </select>
          <ChevronDown className="text-gray-400 w-3.5 h-3.5 pointer-events-none -ml-4" />
        </div>

        {/* Section */}
        <div className="flex items-center gap-1.5 bg-slate-200 border border-gray-200 rounded-xl px-3 py-2 cursor-pointer hover:border-indigo-300 transition-colors">
          <span className="text-gray-400 text-sm">—</span>
          <select className="appearance-none bg-transparent text-gray-700 text-sm outline-none cursor-pointer pr-5">
            <option>Section A</option>
            <option>Section B</option>
            <option>Section C</option>
          </select>
          <ChevronDown className="text-gray-400 w-3.5 h-3.5 pointer-events-none -ml-4" />
        </div>

        {/* Subject */}
        <div className="flex items-center gap-1.5 bg-slate-200   border border-gray-200 rounded-xl px-3 py-2 cursor-pointer hover:border-indigo-300 transition-colors">
          <span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />
          <select className="appearance-none bg-transparent text-gray-700 text-sm outline-none cursor-pointer pr-5">
            <option>Advanced Mathematics</option>
            <option>Physics</option>
            <option>Chemistry</option>
          </select>
          <ChevronDown className="text-gray-400 w-3.5 h-3.5 pointer-events-none -ml-4" />
        </div>

        {/* Search */}
        <div className="relative flex-1 min-w-[180px] ">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search Student Na..."
            className="w-full bg-slate-200 border border-gray-200 text-gray-700 text-sm rounded-xl pl-9 pr-3 py-2 outline-none focus:border-indigo-400 transition-colors"
          />
        </div>

        {/* More Filters */}
        <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors whitespace-nowrap">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          More Filters
        </button>
      </div>

      {/* ── Classwork Performance List ── */}
      <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)]">
        {/* Table Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#1e1e2d]">
            Classwork Performance List
          </h2>
          <div className="flex items-center gap-2 text-gray-400">
            <button className="p-1.5 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button className="p-1.5 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                  Student Name
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                  Submission Date
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                  Status
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                  Remarks / Evaluation
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {cwStudents.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors group"
                >
                  {/* Student Name */}
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${s.avatarBg} ${s.avatarText}`}
                      >
                        {s.initials}
                      </span>
                      <div>
                        <div className="font-bold text-[#1e1e2d] text-sm leading-tight">
                          {s.name}
                        </div>
                        <div className="text-gray-400 text-xs mt-0.5">
                          {s.studentId}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Submission Date */}
                  <td className="py-4 pr-6">
                    <span className="text-sm text-gray-600">
                      {s.submissionDate}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-4 pr-6">
                    <StatusBadge status={s.status} />
                  </td>

                  {/* Remarks */}
                  <td className="py-4 pr-6">
                    {s.remarks ? (
                      <span className="text-sm text-gray-500">{s.remarks}</span>
                    ) : (
                      <button className="flex items-center gap-1 text-indigo-500 hover:text-indigo-700 text-sm font-semibold transition-colors">
                        <Plus className="w-3.5 h-3.5" />
                        Add Remark
                      </button>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-4">
                    <button className="px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-400">
            Showing 1–{cwStudents.length} of 32 Students
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`w-7 h-7 rounded-full text-sm font-semibold transition-all ${
                  currentPage === p
                    ? "bg-[#4f46e5] text-white shadow-md shadow-indigo-200"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              className="w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}