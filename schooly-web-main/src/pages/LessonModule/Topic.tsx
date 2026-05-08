import { useState } from "react";
import {
  Search,
  ChevronDown,
  Plus,
  MoreVertical,
  Layers,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SubjectType = "PHYSICS" | "CHEMISTRY" | "BIOLOGY";

interface TopicEntry {
  id: number;
  name: string;
  lessonName: string;
  subject: SubjectType;
  colorDot: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const topicsData: TopicEntry[] = [
  {
    id: 1,
    name: "Wave-Particle Duality",
    lessonName: "Quantum Mechanics Intro",
    subject: "PHYSICS",
    colorDot: "bg-indigo-500",
  },
  {
    id: 2,
    name: "Heisenberg Uncertainty Principle",
    lessonName: "Quantum Mechanics Intro",
    subject: "PHYSICS",
    colorDot: "bg-indigo-500",
  },
  {
    id: 3,
    name: "Bohr's Atomic Model",
    lessonName: "Atomic Structure",
    subject: "CHEMISTRY",
    colorDot: "bg-emerald-500",
  },
  {
    id: 4,
    name: "Laws of Thermodynamics",
    lessonName: "Thermodynamics Basics",
    subject: "PHYSICS",
    colorDot: "bg-amber-500",
  },
  {
    id: 5,
    name: "Photoelectric Effect",
    lessonName: "Quantum Mechanics Intro",
    subject: "PHYSICS",
    colorDot: "bg-indigo-500",
  },
];

const subjectColors: Record<SubjectType, string> = {
  PHYSICS: "bg-indigo-50 text-indigo-600",
  CHEMISTRY: "bg-emerald-50 text-emerald-600",
  BIOLOGY: "bg-pink-50 text-pink-600",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function FormSelect({
  label,
  options,
  defaultValue,
}: {
  label: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 flex-1">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        {label}
      </label>
      <div className="relative">
        <select
          defaultValue={defaultValue ?? ""}
          className="w-full appearance-none bg-white text-gray-700 text-sm rounded-xl px-4 py-3 pr-10 outline-none cursor-pointer border border-transparent focus:border-indigo-100 focus:ring-2 focus:ring-indigo-50 transition-all shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]"
        >
          {defaultValue === undefined && (
            <option value="" disabled>
              Select {label}
            </option>
          )}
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

export const Topic = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-extrabold text-[var(--color-primary)] leading-tight">
            Topics
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Configure and organize curricular topics for efficient lesson delivery.
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] hover:bg-indigo-900 text-white text-sm font-semibold rounded-full transition-all shadow-lg shadow-indigo-900/20">
          <Plus className="w-4 h-4" />
          Add Topic
        </button>
      </div>

      {/* ── Top Filter Bar ── */}
      <div className="bg-[#f4f7ff] rounded-[24px] p-6 mb-8 flex flex-wrap items-end gap-5">
        <FormSelect
          label="Class"
          options={["Grade 9", "Grade 10", "Grade 11", "Grade 12"]}
          defaultValue="Grade 10"
        />
        <FormSelect
          label="Section"
          options={["Section A", "Section B", "Section C"]}
          defaultValue="Section A"
        />
        <FormSelect
          label="Subject"
          options={["Physics", "Chemistry", "Biology", "Mathematics"]}
          defaultValue="Physics"
        />

        {/* Search Button */}
        <button className="h-[46px] px-6 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-purple-200 shrink-0">
          <Search className="w-4 h-4" />
          Search
        </button>
      </div>

      {/* ── Main Content Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 mb-8">
        {/* ── Left: Create New Topic Form ── */}
        <div className="bg-white rounded-[24px] p-7 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] h-fit border border-gray-50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-[16px] font-bold text-[#1e1e2d]">New Topic</h2>
          </div>

          <div className="flex flex-col gap-1.5 mb-5">
            <label className="text-[12px] font-semibold text-gray-700">
              Lesson
            </label>
            <div className="relative">
              <select
                defaultValue=""
                className="w-full appearance-none bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3 outline-none cursor-pointer border border-transparent focus:border-indigo-100 focus:ring-2 focus:ring-indigo-50 transition-all"
              >
                <option value="" disabled>
                  Select Lesson
                </option>
                <option value="quantum">Quantum Mechanics Intro</option>
                <option value="atomic">Atomic Structure</option>
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 mb-8">
            <label className="text-[12px] font-semibold text-gray-700">
              Topic Name
            </label>
            <input
              type="text"
              placeholder="Enter topic title..."
              className="w-full bg-[#f8faff] text-gray-600 text-sm rounded-xl px-4 py-3 outline-none border border-transparent focus:border-indigo-100 focus:ring-2 focus:ring-indigo-50 transition-all placeholder:text-gray-400"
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

        {/* ── Right: Topic List Table ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.06)] border border-gray-50 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="py-4 px-6 text-sm font-bold text-[#1e1e2d] first:rounded-l-[16px]">
                    Topic Name
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#1e1e2d]">
                    Lesson Name
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#1e1e2d]">
                    Subject
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#1e1e2d] text-right last:rounded-r-[16px]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {topicsData.map((topic) => (
                  <tr
                    key={topic.id}
                    className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors last:border-0"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${topic.colorDot}`}
                        />
                        <span className="font-bold text-[#1e1e2d] text-sm leading-tight max-w-[160px]">
                          {topic.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm font-medium text-gray-500 leading-tight max-w-[160px]">
                        {topic.lessonName}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest ${
                          subjectColors[topic.subject]
                        }`}
                      >
                        {topic.subject}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all inline-flex items-center justify-center">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-auto pt-6 px-2 border-t border-gray-50">
            <p className="text-[11px] font-semibold text-gray-400">
              Showing 5 of 24 topics
            </p>
            <div className="flex items-center gap-1.5">
              <button className="px-3 py-1.5 text-[11px] font-bold text-gray-400 hover:text-indigo-600 transition-colors">
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(1)}
                className={`w-7 h-7 flex items-center justify-center rounded-full text-[11px] font-bold transition-all ${
                  currentPage === 1
                    ? "bg-indigo-100 text-indigo-600"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                1
              </button>
              <button
                onClick={() => setCurrentPage(2)}
                className={`w-7 h-7 flex items-center justify-center rounded-full text-[11px] font-bold transition-all ${
                  currentPage === 2
                    ? "bg-indigo-100 text-indigo-600"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                2
              </button>
              <button className="px-3 py-1.5 text-[11px] font-bold text-gray-600 hover:text-indigo-600 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Plus Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-[60px] h-[60px] bg-[#1e1b4b] hover:bg-indigo-900 text-white rounded-full flex items-center justify-center shadow-xl shadow-indigo-900/30 transition-transform hover:scale-105">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
        </button>
      </div>
    </div>
  );
};
