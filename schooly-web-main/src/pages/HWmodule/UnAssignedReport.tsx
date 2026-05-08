import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Search,
  Download,
  SlidersHorizontal,
  Calendar,
  AlertTriangle,
  MapPin,
  Bell,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type UrgencyStatus = "Urgent" | "Standard";

interface UnassignedEntry {
  id: number;
  grade: string;
  section: string;
  subjectCode: string;
  subjectCodeBg: string;
  subjectCodeText: string;
  subject: string;
  faculty: string;
  status: UrgencyStatus;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const entries: UnassignedEntry[] = [
  {
    id: 1,
    grade: "Grade 10",
    section: "Section A-Alpha",
    subjectCode: "MA",
    subjectCodeBg: "bg-blue-100",
    subjectCodeText: "text-blue-600",
    subject: "Mathematics",
    faculty: "Prof. Robert Langdon",
    status: "Urgent",
  },
  {
    id: 2,
    grade: "Grade 12",
    section: "Section C-Delta",
    subjectCode: "AP",
    subjectCodeBg: "bg-orange-100",
    subjectCodeText: "text-orange-500",
    subject: "Advanced Physics",
    faculty: "Dr. Alan Turing",
    status: "Urgent",
  },
  {
    id: 3,
    grade: "Grade 08",
    section: "Section B-Beta",
    subjectCode: "LI",
    subjectCodeBg: "bg-green-100",
    subjectCodeText: "text-green-600",
    subject: "English Literature",
    faculty: "Ms. Emily Bronte",
    status: "Standard",
  },
  {
    id: 4,
    grade: "Grade 11",
    section: "Section A-Alpha",
    subjectCode: "CH",
    subjectCodeBg: "bg-pink-100",
    subjectCodeText: "text-pink-600",
    subject: "Chemistry",
    faculty: "Mr. Walter White",
    status: "Urgent",
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: UrgencyStatus }) {
  return status === "Urgent" ? (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-500 border border-red-100">
      <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block animate-pulse" />
      Urgent
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-500 border border-indigo-100">
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 inline-block" />
      Standard
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function UnAssignedReport() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Page Header ── */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <h1 className="text-[28px] font-bold text-[#1e1e2d]">
            Unassigned Report
          </h1>
        </div>
        <p className="text-gray-500 text-sm max-w-2xl">
          Overview of academic sessions currently missing mandatory Homework or
          Classwork assignments for the selected period.
        </p>
      </div>

      {/* ── Filter Bar ── */}
      <div className="bg-white rounded-2xl px-5 py-3.5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] mb-6 flex flex-wrap items-center gap-4">
        {/* Active Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Active Date
          </label>
          <div className="flex items-center gap-2 border border-gray-200 bg-slate-200 rounded-xl px-3 py-2 cursor-pointer hover:border-indigo-300 transition-colors">
            <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
            <span className="text-sm text-black font-medium ">
              Oct 24, 2023
            </span>
          </div>
        </div>

        {/* Content Type */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Content Type
          </label>
          <div className="relative">
            <select className="appearance-none bg-slate-200 border border-gray-200 text-gray-700 text-sm rounded-xl px-3 py-2 pr-8 outline-none cursor-pointer focus:border-indigo-400 transition-colors font-medium">
              <option>Homework</option>
              <option>Classwork</option>
              <option>Both</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
          </div>
        </div>

        {/* Search */}
        <div className="relative w-1/2 min-w-[220px] max-w-[400px] ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search Class, Section or Subject..."
            className="w-full bg-white border border-gray-200 text-gray-700 text-sm rounded-xl pl-9 pr-3 py-2 outline-none focus:border-indigo-400 transition-colors"
          />
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Critical Attention */}
        <div className="bg-white rounded-2xl px-5 py-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] border-l-4 border-red-400">
          <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">
            Critical Attention
          </p>
          <p className="text-[30px] font-black text-[#1e1e2d] tracking-tight leading-none mb-1">
            12 Classes
          </p>
          <p className="text-xs text-gray-400">
            Unassigned items for today's deadline
          </p>
        </div>

        {/* Pending Reviews */}
        <div className="bg-white rounded-2xl px-5 py-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] border-l-4 border-indigo-400">
          <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">
            Pending Reviews
          </p>
          <p className="text-[30px] font-black text-[#1e1e2d] tracking-tight leading-none mb-1">
            08 Sections
          </p>
          <p className="text-xs text-gray-400">Awaiting faculty submission</p>
        </div>

        {/* Compliance Rate */}
        <div className="bg-white rounded-2xl px-5 py-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] border-l-4 border-green-400">
          <p className="text-[10px] font-bold text-green-500 uppercase tracking-widest mb-1">
            Compliance Rate
          </p>
          <p className="text-[30px] font-black text-[#1e1e2d] tracking-tight leading-none mb-2">
            84.2%
          </p>
          <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-green-500 transition-all"
              style={{ width: "84.2%" }}
            />
          </div>
        </div>
      </div>

      {/* ── Missing Assignments Table ── */}
      <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] mb-6">
        {/* Table Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-[#1e1e2d]">
            Missing Assignments Table
          </h2>
          <div className="flex items-center gap-2 text-gray-400">
            <button className="p-1.5 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <button className="p-1.5 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-5">
                  Class
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-5">
                  Section
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-5">
                  Subject
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-5">
                  Faculty Head
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-5">
                  Status
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr
                  key={e.id}
                  className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors group"
                >
                  {/* Class */}
                  <td className="py-4 pr-5">
                    <span className="font-bold text-[#1e1e2d] text-sm">
                      {e.grade}
                    </span>
                  </td>

                  {/* Section */}
                  <td className="py-4 pr-5">
                    <span className="text-sm text-gray-600">{e.section}</span>
                  </td>

                  {/* Subject */}
                  <td className="py-4 pr-5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold flex-shrink-0 ${e.subjectCodeBg} ${e.subjectCodeText}`}
                      >
                        {e.subjectCode}
                      </span>
                      <span className="text-sm font-semibold text-gray-700">
                        {e.subject}
                      </span>
                    </div>
                  </td>

                  {/* Faculty */}
                  <td className="py-4 pr-5">
                    <span className="text-sm text-gray-600">{e.faculty}</span>
                  </td>

                  {/* Status */}
                  <td className="py-4 pr-5">
                    <StatusBadge status={e.status} />
                  </td>

                  {/* Action */}
                  <td className="py-4">
                    <button className="px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
                      Assign Now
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
            Showing 4 of 15 unassigned entries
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
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Automated Notifications Banner ── */}
      <div className="bg-[#1e1e2d] rounded-[24px] px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_4px_24px_rgba(30,30,45,0.18)] relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start gap-4 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <MapPin className="w-4 h-4 text-indigo-300" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Bell className="w-3.5 h-3.5 text-green-400" />
              <p className="text-sm font-bold text-white">
                Automated Notifications Enabled
              </p>
            </div>
            <p className="text-[12px] text-gray-400 leading-relaxed max-w-xl">
              Faculty members for the highlighted classes have been
              automatically notified via the portal. If assignments are not
              updated by 4:00 PM, a direct supervisor alert will be generated.
            </p>
          </div>
        </div>

        <button className="relative z-10 flex-shrink-0 px-5 py-2.5 bg-white hover:bg-indigo-50 text-[#1e1e2d] text-sm font-bold rounded-2xl transition-all shadow-md whitespace-nowrap">
          Send Manual Reminders
        </button>
      </div>
    </div>
  );
}
