import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Search,
  Download,
  Printer,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Calendar,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type HWStatus = "Submitted" | "Pending";
type SubStatus = "On Time" | "Late" | "Missing";

interface Student {
  id: number;
  initials: string;
  avatarColor: string;
  name: string;
  studentId: string;
  hwStatus: HWStatus;
  subStatus: SubStatus;
  score: number | null;
  maxScore: number;
  remarks: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const students: Student[] = [
  {
    id: 1,
    initials: "AA",
    avatarColor: "bg-amber-400",
    name: "Aaron Anderson",
    studentId: "ID: #CTU-2007",
    hwStatus: "Submitted",
    subStatus: "On Time",
    score: 92,
    maxScore: 100,
    remarks: "Excellent…",
  },
  {
    id: 2,
    initials: "BW",
    avatarColor: "bg-pink-400",
    name: "Bella Watson",
    studentId: "ID: #CTU-2344",
    hwStatus: "Submitted",
    subStatus: "Late",
    score: 78,
    maxScore: 100,
    remarks: "Submission wa…",
  },
  {
    id: 3,
    initials: "CD",
    avatarColor: "bg-orange-400",
    name: "Caleb Davis",
    studentId: "ID: #CTU-3012",
    hwStatus: "Pending",
    subStatus: "Missing",
    score: null,
    maxScore: 100,
    remarks: "Action…",
  },
  {
    id: 4,
    initials: "EM",
    avatarColor: "bg-indigo-400",
    name: "Elena Martinez",
    studentId: "ID: #CTU-2022",
    hwStatus: "Submitted",
    subStatus: "On Time",
    score: 98,
    maxScore: 100,
    remarks: "Outstanding…",
  },
];

// ─── Trend Data (sparkline-style bar graph) ───────────────────────────────────

const trendData = [
  { label: "Assignment 1", classAvg: 72, globalAvg: 68 },
  { label: "Assignment 2", classAvg: 80, globalAvg: 70 },
  { label: "Assignment 3", classAvg: 75, globalAvg: 72 },
  { label: "Assignment 4", classAvg: 88, globalAvg: 74 },
  { label: "Assignment 5", classAvg: 92, globalAvg: 76 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function hwStatusBadge(status: HWStatus) {
  return status === "Submitted" ? (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-green-50 text-green-600">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
      Submitted
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-orange-50 text-orange-500">
      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />
      Pending
    </span>
  );
}

function subStatusBadge(status: SubStatus) {
  if (status === "On Time")
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-500">
        On Time
      </span>
    );
  if (status === "Late")
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-500">
        Late
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-red-50 text-gray-500">
      Missing
    </span>
  );
}

function ScoreBar({ score, max }: { score: number | null; max: number }) {
  if (score === null)
    return <span className="text-sm text-gray-400">0/{max}</span>;
  const pct = (score / max) * 100;
  const color =
    pct >= 85 ? "bg-green-500" : pct >= 60 ? "bg-amber-400" : "bg-red-400";
  return (
    <div className="flex flex-col gap-1 min-w-[100px]">
      <span className="text-sm font-bold text-gray-700">
        {score}/{max}
      </span>
      <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  badge,
  badgeColor,
  valueColor,
  trend,
  trendLabel,
}: {
  label: string;
  value: string;
  badge?: string;
  badgeColor?: string;
  valueColor?: string;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
}) {
  const TrendIcon =
    trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor =
    trend === "up"
      ? "text-green-500"
      : trend === "down"
      ? "text-red-500"
      : "text-gray-400";

  return (
    <div className="bg-white rounded-2xl px-5 py-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] flex flex-col gap-1">
      <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
        {label}
      </p>
      <div className="flex items-end gap-2 flex-wrap">
        <span
          className={`text-[28px] font-black tracking-tight leading-none ${
            valueColor ?? "text-[#1e1e2d]"
          }`}
        >
          {value}
        </span>
        {badge && (
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full mb-0.5 ${badgeColor}`}
          >
            {badge}
          </span>
        )}
      </div>
      {trendLabel && (
        <div className={`flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
          <TrendIcon className="w-3.5 h-3.5" />
          {trendLabel}
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HWReport() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
        <span className="hover:text-indigo-600 cursor-pointer transition-colors">
          Projects
        </span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-indigo-600 font-semibold">HW Evaluation</span>
      </div>

      {/* ── Page Header ── */}
      <h1 className="text-[28px] font-bold text-[#1e1e2d] mb-5">
        HW Evaluation Report
      </h1>

      {/* ── Filter Bar ── */}
      <div className="bg-white rounded-2xl px-6 py-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] mb-6 flex flex-wrap items-end gap-4">
        {/* Class */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Class
          </label>
          <div className="relative">
            <select className="appearance-none bg-slate-200 border border-gray-200 text-gray-700 text-sm rounded-xl px-3 py-2 pr-7 outline-none cursor-pointer focus:border-indigo-400 transition-colors">
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
          </div>
        </div>

        {/* Section */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold  text-gray-400 uppercase tracking-widest">
            Section
          </label>
          <div className="relative">
            <select className="appearance-none bg-slate-200 border border-gray-200 text-gray-700 text-sm rounded-xl px-3 py-2 pr-7 outline-none cursor-pointer focus:border-indigo-400 transition-colors">
              <option>Sec A</option>
              <option>Sec B</option>
              <option>Sec C</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Subject
          </label>
          <div className="relative">
            <select className="appearance-none bg-slate-200 border border-gray-200 text-gray-700 text-sm rounded-xl px-3 py-2 pr-7 outline-none cursor-pointer focus:border-indigo-400 transition-colors">
              <option>Advanced Mathematics</option>
              <option>Physics</option>
              <option>Chemistry</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
          </div>
        </div>

        {/* Date Range */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Date Range
          </label>
          <div className="flex items-center gap-2 bg-slate-200 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 cursor-pointer hover:border-indigo-400 transition-colors whitespace-nowrap">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>Oct 1 – Oct 15</span>
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest opacity-0 select-none">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search student name..."
              className="w-full bg-slate-200 border border-gray-200 text-gray-700 text-sm rounded-xl pl-9 pr-3 py-2 outline-none focus:border-indigo-400 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 ">
        <StatCard
          label="Total Submissions"
          value="42/45"
          trend="up"
          trendLabel="+81%"
        />
        <StatCard
          label="Average Score"
          value="88.4"
          trend="up"
          trendLabel="+4.2%"
        />
        <StatCard
          label="Pending Eval"
          value="08"
          badge="High Priority"
          badgeColor="bg-orange-50 text-orange-500"
        />
        <StatCard
          label="Late Submissions"
          value="03"
          valueColor="text-red-500"
          badge="Stable"
          badgeColor="bg-gray-100 text-gray-500"
        />
      </div>

      {/* ── Student Evaluation Matrix ── */}
      <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] mb-6">
        {/* Table Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#1e1e2d]">
            Student Evaluation Matrix
          </h2>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors">
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-[#4f46e5] hover:bg-[#4338ca] rounded-xl text-sm text-white font-semibold transition-colors">
              <Printer className="w-3.5 h-3.5" />
              Print Report
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                  Student Name
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                  Homework Status
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                  Submission Status
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                  Grade/Score
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                  Remarks
                </th>
                <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors"
                >
                  {/* Student Name */}
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${s.avatarColor}`}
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

                  {/* HW Status */}
                  <td className="py-4 pr-4">{hwStatusBadge(s.hwStatus)}</td>

                  {/* Submission Status */}
                  <td className="py-4 pr-4">{subStatusBadge(s.subStatus)}</td>

                  {/* Grade/Score */}
                  <td className="py-4 pr-4">
                    <ScoreBar score={s.score} max={s.maxScore} />
                  </td>

                  {/* Remarks */}
                  <td className="py-4 pr-4">
                    <span
                      className={`text-sm ${
                        s.hwStatus === "Pending"
                          ? "text-red-400 font-semibold"
                          : "text-gray-500"
                      }`}
                    >
                      {s.remarks}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                      <MoreVertical className="w-4 h-4" />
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
            Showing 1 to {students.length} of 40 students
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

      {/* ── Bottom Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* Performance Trend Chart */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-[#1e1e2d]">
              Performance Trend
            </h2>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-indigo-500 inline-block" />
                Current Class
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-gray-300 inline-block" />
                Global Average
              </span>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end gap-4 h-36 px-2">
            {trendData.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1 flex-1">
                <div className="flex items-end gap-1 w-full justify-center h-28">
                  {/* Class bar */}
                  <div
                    className="w-5 rounded-t-lg bg-indigo-500 transition-all"
                    style={{ height: `${(d.classAvg / 100) * 112}px` }}
                  />
                  {/* Global bar */}
                  <div
                    className="w-5 rounded-t-lg bg-gray-200 transition-all"
                    style={{ height: `${(d.globalAvg / 100) * 112}px` }}
                  />
                </div>
                <span className="text-[10px] text-gray-400 text-center leading-tight uppercase tracking-wide">
                  {d.label.replace("Assignment ", "Asgn ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Insights */}
        <div className="bg-[#2f2b6e] rounded-[24px] p-6 flex flex-col gap-4 shadow-[0_4px_24px_rgba(79,70,229,0.25)] relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center gap-2 relative z-10">
            <Sparkles className="w-4 h-4 text-indigo-300" />
            <h2 className="text-base font-bold text-white">Quick Insights</h2>
          </div>

          <ul className="flex flex-col gap-3 relative z-10">
            {[
              "Most students struggled with Question 4 in Assignment 3.",
              "80% of submissions were made in the final 2 hours.",
              "Class average improved by 12% compared to last term.",
            ].map((insight, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full bg-indigo-400/40 border border-indigo-300/50 flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 block" />
                </span>
                <span className="text-[13px] text-indigo-100/80 leading-snug">
                  {insight}
                </span>
              </li>
            ))}
          </ul>

          <button className="relative z-10 mt-auto w-full py-2.5 bg-white hover:bg-indigo-50 text-indigo-700 text-sm font-bold rounded-2xl transition-all shadow-md flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Generate AI Deep Dive
          </button>
        </div>
      </div>
    </div>
  );
}