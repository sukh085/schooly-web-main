import { useState } from "react";
import {
  ChevronDown,
  Search,
  Download,
  Printer,
  MoreVertical,
  CheckCircle2,
  PlaySquare,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LessonProgress {
  id: number;
  name: string;
  unit: string;
  totalTopics: number;
  completed: number;
  progress: number;
  isCompleted: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const lessonsData: LessonProgress[] = [
  {
    id: 1,
    name: "Quadratic Equations",
    unit: "Unit 1: Algebra Foundations",
    totalTopics: 12,
    completed: 12,
    progress: 100,
    isCompleted: true,
  },
  {
    id: 2,
    name: "Trigonometric Functions",
    unit: "Unit 2: Geometry",
    totalTopics: 15,
    completed: 9,
    progress: 60,
    isCompleted: false,
  },
  {
    id: 3,
    name: "Complex Numbers",
    unit: "Unit 3: Theoretical Math",
    totalTopics: 8,
    completed: 2,
    progress: 25,
    isCompleted: false,
  },
  {
    id: 4,
    name: "Probability & Statistics",
    unit: "Unit 4: Data Science",
    totalTopics: 20,
    completed: 20,
    progress: 100,
    isCompleted: true,
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export const LessonReport = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Page Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2">
            Analytical Dashboard
          </p>
          <h1 className="text-[32px] font-bold text-[#1e1e2d] leading-tight">
            Lesson Report
          </h1>
          <p className="text-sm text-gray-400 mt-1 max-w-2xl">
            Comprehensive track of lesson completion across all curricula and
            grade levels. Data updated as of current session.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-3 bg-white border border-gray-200 hover:border-indigo-200 text-[#1e1e2d] text-sm font-bold rounded-xl flex items-center gap-2 transition-all shadow-sm">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="px-6 py-3 bg-[#312e81] hover:bg-[#28256a] text-white text-sm font-bold rounded-xl flex items-center gap-2 transition-all shadow-md shadow-indigo-900/20">
            <Printer className="w-4 h-4" />
            Print Report
          </button>
        </div>
      </div>

      {/* ── Filter Section ── */}
      <div className="bg-white rounded-[24px] p-6 mb-8 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 flex flex-wrap items-end gap-5">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Class
          </label>
          <div className="relative">
            <select
              defaultValue="Grade 10 - Secondary"
              className="w-full appearance-none bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3.5 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 transition-all"
            >
              <option>Grade 10 - Secondary</option>
              <option>Grade 11 - Higher Secondary</option>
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
              defaultValue="Section A (Elite)"
              className="w-full appearance-none bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3.5 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 transition-all"
            >
              <option>Section A (Elite)</option>
              <option>Section B (Standard)</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-[1.5] min-w-[250px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Subject
          </label>
          <div className="relative">
            <select
              defaultValue="Advanced Mathematics"
              className="w-full appearance-none bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3.5 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 transition-all"
            >
              <option>Advanced Mathematics</option>
              <option>Physics</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <button className="w-12 h-12 bg-[#312e81] hover:bg-[#28256a] text-white rounded-full flex items-center justify-center transition-all shadow-md shrink-0">
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* ── Main Content: Table ── */}
      <div className="bg-white rounded-[24px] shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 mb-8 overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-gray-50">
          <h2 className="text-lg font-bold text-[#312e81]">
            Completion Metrics
          </h2>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#059669]" />
              <span className="text-gray-500">Completed (100%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#4f46e5]" />
              <span className="text-gray-500">In Progress</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto pb-4">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50 bg-[#f8f9ff]">
                <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Lesson Name
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">
                  Total Topics
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">
                  Completed
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Progress Status
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {lessonsData.map((lesson) => (
                <tr
                  key={lesson.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors last:border-0"
                >
                  <td className="py-6 px-6">
                    <div className="flex items-center gap-4">
                      {lesson.isCompleted ? (
                        <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="M4.93 19.07l2.83-2.83"/><path d="M16.24 7.76l2.83-2.83"/></svg>
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-[#1e1e2d] text-[15px] mb-0.5">
                          {lesson.name}
                        </p>
                        <p className="text-[11px] text-gray-400">
                          {lesson.unit}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 px-6 text-center">
                    <span className="text-[15px] font-bold text-gray-600">
                      {lesson.totalTopics}
                    </span>
                  </td>
                  <td className="py-6 px-6 text-center">
                    <span className="text-[15px] font-bold text-gray-600">
                      {lesson.completed}
                    </span>
                  </td>
                  <td className="py-6 px-6 w-[300px]">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest ${
                          lesson.isCompleted
                            ? "text-emerald-500"
                            : "text-indigo-500"
                        }`}
                      >
                        {lesson.progress < 30
                          ? "Initial Stage"
                          : lesson.isCompleted
                          ? "Completed"
                          : "In Progress"}
                      </span>
                      <span className="text-xs font-bold text-gray-500">
                        {lesson.progress}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          lesson.isCompleted ? "bg-[#059669]" : "bg-[#4f46e5]"
                        }`}
                        style={{ width: `${lesson.progress}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-6 px-6 text-right">
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors inline-flex">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-50">
          <p className="text-[11px] font-medium text-gray-400">
            Showing 4 of 12 lessons for the selected filters
          </p>
          <div className="flex items-center gap-1.5">
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#312e81] text-white text-xs font-bold">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-50 text-xs font-bold transition-colors">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-50 text-xs font-bold transition-colors">
              3
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom Cards Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-[24px] p-7 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              Avg. Completion
            </p>
            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
            </div>
          </div>
          <h3 className="text-[36px] font-bold text-[#312e81] mb-2 leading-none">
            72.4%
          </h3>
          <p className="text-[11px] font-bold text-emerald-500">
            ↑ +4.2% from last month
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-[24px] p-7 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              Lessons Active
            </p>
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
              <PlaySquare className="w-4 h-4 text-purple-500" />
            </div>
          </div>
          <h3 className="text-[36px] font-bold text-[#1e1e2d] mb-2 leading-none">
            12
          </h3>
          <p className="text-[11px] text-gray-400">Currently being taught</p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#312e81] rounded-[24px] p-7 text-white shadow-xl relative overflow-hidden flex flex-col justify-center">
          {/* Subtle bg overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent" />

          <div className="relative z-10">
            <p className="text-[11px] font-bold text-indigo-200 uppercase tracking-widest mb-3">
              Syllabus Health
            </p>
            <h3 className="text-[32px] font-bold mb-3">Excellent</h3>
            <p className="text-xs text-indigo-100">
              8 lessons ahead of schedule
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
