import { useState } from "react";
import {
  ChevronDown,
  Search,
  Download,
  Printer,
  Eye,
  Pencil,
  Plus,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type StatusType = "Completed" | "Pending";

interface TopicData {
  id: number;
  name: string;
  unit: string;
  lessonName: string;
  status: StatusType;
  dateCovered: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const topicsData: TopicData[] = [
  {
    id: 1,
    name: "Quadratic Equations",
    unit: "Unit 2: Algebra Essentials",
    lessonName: "L-04: Solving by Factoring",
    status: "Completed",
    dateCovered: "Oct 12, 2024",
  },
  {
    id: 2,
    name: "Complex Numbers",
    unit: "Unit 2: Algebra Essentials",
    lessonName: "L-05: Imaginary Roots",
    status: "Pending",
    dateCovered: "Scheduled Oct 28",
  },
  {
    id: 3,
    name: "Arithmetic Progressions",
    unit: "Unit 3: Sequences",
    lessonName: "L-01: Common Differences",
    status: "Completed",
    dateCovered: "Sep 24, 2024",
  },
  {
    id: 4,
    name: "Polynomial Functions",
    unit: "Unit 2: Algebra Essentials",
    lessonName: "L-03: Remainder Theorem",
    status: "Completed",
    dateCovered: "Oct 05, 2024",
  },
  {
    id: 5,
    name: "Geometric Sequences",
    unit: "Unit 3: Sequences",
    lessonName: "L-04: Sum to Infinity",
    status: "Pending",
    dateCovered: "Unscheduled",
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export const TopicReport = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-bold text-[#1e1e2d] leading-tight">
            Topic Report
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Monitor curriculum coverage and student mastery levels.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
              Academic Session
            </p>
            <p className="text-sm font-bold text-[#1e1e2d]">2024-25</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            {/* Mock Avatar */}
            <img
              src={`https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=ffdfbf`}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* ── Filter Section ── */}
      <div className="bg-white rounded-[24px] p-6 mb-8 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 flex flex-wrap items-end gap-5">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Select Class
          </label>
          <div className="relative">
            <select
              defaultValue="Grade 10 - Mathematics"
              className="w-full appearance-none bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3.5 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 transition-all"
            >
              <option>Grade 10 - Mathematics</option>
              <option>Grade 11 - Mathematics</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Section
          </label>
          <div className="relative">
            <select
              defaultValue="Section A (Morning)"
              className="w-full appearance-none bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3.5 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 transition-all"
            >
              <option>Section A (Morning)</option>
              <option>Section B (Afternoon)</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-[1.5] min-w-[250px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Search Topic
          </label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Quantum Mechanics..."
              className="w-full bg-[#f8faff] text-gray-600 text-sm rounded-xl pl-10 pr-4 py-3.5 outline-none border border-transparent focus:border-indigo-100 transition-all"
            />
          </div>
        </div>

        <button className="h-[46px] px-8 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-200">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          Generate Report
        </button>
      </div>

      {/* ── Main Content: Table ── */}
      <div className="bg-white rounded-[24px] shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 mb-8 relative">
        <div className="p-6 flex items-center justify-between border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>
            </div>
            <h2 className="text-[16px] font-bold text-[#1e1e2d]">
              Topic Summary Table
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              <Printer className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-4">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f8faff]">
                <th className="py-4 px-6 text-[11px] font-bold text-gray-500">
                  Topic Name
                </th>
                <th className="py-4 px-6 text-[11px] font-bold text-gray-500">
                  Lesson
                </th>
                <th className="py-4 px-6 text-[11px] font-bold text-gray-500">
                  Status
                </th>
                <th className="py-4 px-6 text-[11px] font-bold text-gray-500">
                  Date Covered
                </th>
                <th className="py-4 px-6 text-[11px] font-bold text-gray-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {topicsData.map((topic, i) => (
                <tr
                  key={topic.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors last:border-0"
                >
                  <td className="py-5 px-6">
                    <p className="font-bold text-[#1e1e2d] text-[14px]">
                      {topic.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{topic.unit}</p>
                  </td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        {topic.lessonName}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    {topic.status === "Completed" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="py-5 px-6">
                    <span
                      className={`text-sm ${
                        topic.status === "Pending"
                          ? "text-gray-400 italic"
                          : "text-gray-600 font-medium"
                      }`}
                    >
                      {topic.dateCovered}
                    </span>
                  </td>
                  <td className="py-5 px-6">
                    {topic.status === "Completed" ? (
                      <button className="p-1.5 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    ) : (
                      <button className="p-1.5 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Floating Plus Button */}
        <button className="absolute -right-5 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#4f46e5] text-white rounded-full flex items-center justify-center shadow-xl shadow-indigo-500/30 hover:scale-105 transition-transform z-10">
          <Plus className="w-6 h-6" />
        </button>

        {/* Pagination */}
        <div className="p-6 border-t border-gray-50 flex items-center justify-between">
          <p className="text-[11px] font-semibold text-gray-400">
            Showing 5 of 42 Topics in Curriculum
          </p>
          <div className="flex items-center gap-2">
            <button className="w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-full bg-[#4f46e5] text-white text-[11px] font-bold">
              1
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-50 text-[11px] font-bold">
              2
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-50 text-[11px] font-bold">
              3
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom Cards Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50">
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            Topics Completed
          </p>
          <h3 className="text-3xl font-bold text-[#1e1e2d] mb-4">28/42</h3>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-emerald-500 w-[66%]" />
          </div>
          <p className="text-[11px] font-bold text-emerald-500">
            +12% from last month
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50">
          <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mb-4">
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            Average Coverage Speed
          </p>
          <h3 className="text-3xl font-bold text-[#1e1e2d] mb-4 flex items-end gap-2">
            4.2 <span className="text-sm text-gray-400 font-medium mb-1">Topics/Wk</span>
          </h3>
          <p className="text-[11px] text-gray-400 italic mt-6">
            Pacing matches syllabus targets
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#4f46e5] rounded-[24px] p-6 text-white relative overflow-hidden flex flex-col justify-between">
          <div className="absolute right-0 bottom-0 opacity-10">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22l10-4 10 4L12 2z"/></svg>
          </div>
          <div className="relative z-10">
            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-2">
              Next Major Milestone
            </p>
            <h3 className="text-xl font-bold mb-3">Unit 4: Geometry & Shapes</h3>
            <p className="text-xs text-indigo-100 leading-relaxed mb-6">
              Begins in 12 days. Preparation materials are ready for review.
            </p>
          </div>
          <button className="relative z-10 self-start px-5 py-2.5 bg-white/20 hover:bg-white/30 text-white text-sm font-bold rounded-xl transition-colors backdrop-blur-sm">
            Review Unit Plan
          </button>
        </div>
      </div>
    </div>
  );
};
