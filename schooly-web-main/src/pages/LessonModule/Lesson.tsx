import { useState } from "react";
import {
  Search,
  ChevronDown,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Info,
  BookOpen,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LessonEntry {
  id: number;
  name: string;
  className: string;
  section: string;
  subject: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const lessonsData: LessonEntry[] = [
  {
    id: 1,
    name: "Introduction to Geometry",
    className: "Class 10",
    section: "A",
    subject: "Mathematics",
  },
  {
    id: 2,
    name: "Atomic Structures",
    className: "Class 11",
    section: "B",
    subject: "Chemistry",
  },
  {
    id: 3,
    name: "Calculus Fundamentals",
    className: "Class 12",
    section: "C",
    subject: "Mathematics",
  },
  {
    id: 4,
    name: "The French Revolution",
    className: "Class 9",
    section: "A",
    subject: "History",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function FormSelect({
  label,
  options,
  placeholder,
}: {
  label: string;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 flex-1">
      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
        {label}
      </label>
      <div className="relative">
        <select
          defaultValue=""
          className="w-full appearance-none bg-white text-gray-600 text-sm rounded-xl px-4 py-3 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 focus:ring-2 focus:ring-indigo-50 transition-all shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]"
        >
          <option value="" disabled>
            {placeholder ?? `Select ${label}`}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export const Lesson = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
        <span className="hover:text-indigo-600 cursor-pointer transition-colors">
          Lesson Module
        </span>
        <ChevronRightIcon className="w-3 h-3" />
        <span className="text-indigo-600 font-semibold">Lessons</span>
      </div>

      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-bold text-[#1e1e2d] leading-tight">
            Lessons
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage and organize your academic lesson plans for the current session.
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] hover:bg-indigo-900 text-white text-sm font-semibold rounded-full transition-all shadow-lg shadow-indigo-900/20">
          <Plus className="w-4 h-4" />
          Add Lesson
        </button>
      </div>

      {/* ── Top Filter Bar ── */}
      <div className="bg-[#f4f7ff] rounded-[24px] p-6 mb-8 flex flex-wrap items-end gap-5">
        <FormSelect
          label="Class"
          options={["Class 9", "Class 10", "Class 11", "Class 12"]}
          placeholder="Select Class"
        />
        <FormSelect
          label="Section"
          options={["A", "B", "C"]}
          placeholder="Select Section"
        />
        <FormSelect
          label="Subject"
          options={["Mathematics", "Physics", "Chemistry", "History"]}
          placeholder="Select Subject"
        />
        
        {/* Search Button */}
        <button className="w-11 h-11 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl flex items-center justify-center transition-colors shadow-md shadow-indigo-200 shrink-0">
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* ── Main Content Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 mb-8">
        {/* ── Left: Create New Lesson Form ── */}
        <div className="bg-white rounded-[24px] p-7 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] h-fit border border-gray-50">
          <h2 className="text-lg font-bold text-indigo-600 mb-6">
            Create New Lesson
          </h2>

          <div className="flex flex-col gap-2 mb-8">
            <label className="text-[12px] font-semibold text-gray-600">
              Lesson Name (Chapter Name)
            </label>
            <input
              type="text"
              placeholder="e.g. Quantum Mechanics in..."
              className="w-full bg-[#f4f7ff] text-gray-600 text-sm rounded-xl px-4 py-3.5 outline-none focus:bg-indigo-50 focus:ring-2 focus:ring-indigo-100 transition-all placeholder:text-gray-400"
            />
          </div>

          <div className="flex flex-col gap-3">
            <button className="w-full py-3.5 bg-[var(--color-primary)] hover:bg-indigo-900 active:scale-[0.99] text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-indigo-900/20">
              Save
            </button>
            <button className="w-full py-3.5 bg-white border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 active:scale-[0.99] text-indigo-600 text-sm font-bold rounded-xl transition-all">
              Save & Repeat
            </button>
          </div>
        </div>

        {/* ── Right: Lesson List Table ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 flex flex-col">
          {/* Table Header */}
          <div className="flex items-center justify-between mb-6 px-2">
            <h2 className="text-xl font-bold text-[#1e1e2d]">Lesson List</h2>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full">
              <Info className="w-3.5 h-3.5" />
              12 Lessons Found
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left ">
              <thead>
                <tr>
                  <th className="py-4 px-5 text-[10px] font-bold text-gray-500 uppercase tracking-wider first:rounded-l-xl">
                    Lesson Name
                  </th>
                  <th className="py-4 px-5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    Class
                  </th>
                  <th className="py-4 px-5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="py-4 px-5 text-[10px] font-bold text-gray-500 uppercase tracking-wider last:rounded-r-xl">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {lessonsData.map((lesson) => (
                  <tr
                    key={lesson.id}
                    className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors last:border-0"
                  >
                    <td className="py-5 px-5">
                      <span className="font-bold text-[#1e1e2d] text-[15px]">
                        {lesson.name}
                      </span>
                    </td>
                    <td className="py-5 px-5">
                      <div className="text-sm font-medium text-gray-600">
                        {lesson.className}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        - {lesson.section}
                      </div>
                    </td>
                    <td className="py-5 px-5">
                      <span className="text-sm font-semibold text-indigo-500">
                        {lesson.subject}
                      </span>
                    </td>
                    <td className="py-5 px-5">
                      <div className="flex items-center gap-3">
                        <button className="p-1.5 text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 rounded-lg transition-all">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-auto pt-6 px-2">
            <p className="text-xs font-medium text-gray-400">
              Showing 1 to 4 of 12 entries
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:bg-gray-50 hover:text-indigo-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPage((p) => p + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:bg-gray-50 hover:text-indigo-600 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Banner ── */}
      <div className="relative rounded-[24px] bg-[#3a4382] overflow-hidden p-8 sm:p-10 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between min-h-[160px]">
        {/* Background gradient/pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c3365] to-transparent opacity-90 z-0" />
        
        {/* Subtle decorative elements for the "pencils/desk" background feel */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent mix-blend-overlay z-0" />

        <div className="relative z-10 max-w-xl">
          <h2 className="text-xl font-bold mb-2 tracking-wide">
            Structure your Curriculum
          </h2>
          <p className="text-sm text-indigo-100/80 leading-relaxed font-medium">
            Divide your subjects into logical lessons and topics to ensure a
            smooth teaching flow throughout the academic year.
          </p>
        </div>

        <div className="relative z-10 mt-6 sm:mt-0">
          <BookOpen className="w-24 h-24 text-white/10" strokeWidth={1} />
        </div>
      </div>
    </div>
  );
};
