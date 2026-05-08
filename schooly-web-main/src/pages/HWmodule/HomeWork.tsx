import { useState } from "react";
import {
  ChevronDown,
  Calendar,
  Search,
  UploadCloud,
  SlidersHorizontal,
  MoreVertical,
  Plus,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type StatusType = "Published" | "Draft";

interface Assignment {
  id: number;
  grade: string;
  section: string;
  subject: string;
  subjectColor: string;
  homeworkDate: string;
  submissionDate: string;
  status: StatusType;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const assignments: Assignment[] = [
  {
    id: 1,
    grade: "Grade 10",
    section: "Section A",
    subject: "Mathematics",
    subjectColor: "#6366f1",
    homeworkDate: "Oct 24, 2023",
    submissionDate: "Oct 27, 2023",
    status: "Published",
  },
  {
    id: 2,
    grade: "Grade 12",
    section: "Section C",
    subject: "Physics",
    subjectColor: "#8b5cf6",
    homeworkDate: "Oct 25, 2023",
    submissionDate: "Oct 28, 2023",
    status: "Draft",
  },
  {
    id: 3,
    grade: "Grade 11",
    section: "Section B",
    subject: "Chemistry",
    subjectColor: "#a855f7",
    homeworkDate: "Oct 22, 2023",
    submissionDate: "Oct 25, 2023",
    status: "Published",
  },
];

// ─── Select Field ─────────────────────────────────────────────────────────────

function SelectField({
  label,
  options,
  defaultValue,
}: {
  label: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
        {label}
      </label>
      <div className="relative">
        <select
          defaultValue={defaultValue ?? ""}
          className="w-full appearance-none bg-white border border-gray-200 text-gray-700 text-sm rounded-xl px-3 py-2.5 pr-8 outline-none cursor-pointer focus:border-indigo-400 transition-colors"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
      </div>
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: StatusType }) {
  const isPublished = status === "Published";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold ${
        isPublished
          ? "bg-green-50 text-green-600"
          : "bg-gray-100 text-gray-500"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isPublished ? "bg-green-500" : "bg-gray-400"
        }`}
      />
      {status}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HomeWork() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 2;

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Page Header ── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[28px] font-bold text-[#1e1e2d] mb-1">
            Homework Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            Manage and track student assignments across all classes.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[var(--color-on-primary-fixed-variant)] hover:bg-[#4338ca] text-white text-sm font-semibold rounded-full transition-all shadow-md shadow-indigo-200 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          Add Homework
        </button>
      </div>

      {/* ── Filter Bar ── */}
      <div className="bg-white rounded-2xl px-6 py-4 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] mb-6 flex flex-wrap items-end gap-4">
        <SelectField
          label="Class"
          options={["Grade 10", "Grade 11", "Grade 12"]}
          defaultValue="Grade 10"
        />
        <SelectField
          label="Section"
          options={["Section A", "Section B", "Section C"]}
          defaultValue="Section A"
        />
        <SelectField
          label="Subject"
          options={["Mathematics", "Physics", "Chemistry"]}
          defaultValue="Mathematics"
        />

        {/* Start Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Start Date
          </label>
          <div className="relative">
            <input
              type="date"
              className="w-full bg-white border border-gray-200 text-gray-500 text-sm rounded-xl px-3 py-2.5 pr-8 outline-none focus:border-indigo-400 transition-colors cursor-pointer"
            />
          </div>
        </div>

        {/* End Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            End Date
          </label>
          <div className="relative">
            <input
              type="date"
              className="w-full bg-white border border-gray-200 text-gray-500 text-sm rounded-xl px-3 py-2.5 pr-8 outline-none focus:border-indigo-400 transition-colors cursor-pointer"
            />
          </div>
        </div>

        <button className="flex items-center gap-2 px-5 py-2.5 bg-[var(--color-primary)] hover:bg-[#2f2b6e] text-white text-sm font-semibold rounded-xl transition-all whitespace-nowrap">
          <Search className="w-4 h-4" />
          Search
        </button>
      </div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* ── Left: Create Assignment Form ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] flex flex-col gap-4 h-fit">
          {/* Form title */}
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-lg bg-[#eef2ff] flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            </div>
            <h2 className="text-base font-bold text-[#1e1e2d]">
              Create Assignment
            </h2>
          </div>

          {/* Class & Section */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-gray-600">
                Class
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-3 py-2.5 pr-7 outline-none cursor-pointer">
                  <option value="">Select</option>
                  <option>Grade 10</option>
                  <option>Grade 11</option>
                  <option>Grade 12</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-gray-600">
                Section
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-3 py-2.5 pr-7 outline-none cursor-pointer">
                  <option value="">Select</option>
                  <option>Section A</option>
                  <option>Section B</option>
                  <option>Section C</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-semibold text-gray-600">
              Subject
            </label>
            <div className="relative">
              <select className="w-full appearance-none bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-3 py-2.5 pr-7 outline-none cursor-pointer">
                <option value="">Select Subject</option>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Chemistry</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
            </div>
          </div>

          {/* Homework Date & Submission Date */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-gray-600">
                Homework Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  className="w-full bg-[#f4f7ff] text-gray-500 text-sm rounded-xl px-3 py-2.5 outline-none cursor-pointer"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-gray-600">
                Submission Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  className="w-full bg-[#f4f7ff] text-gray-500 text-sm rounded-xl px-3 py-2.5 outline-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Attach Document */}
          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-semibold text-gray-600">
              Attach Document
            </label>
            <label className="flex flex-col items-center justify-center gap-2 bg-[#f4f7ff] border-2 border-dashed border-indigo-200 rounded-xl px-4 py-5 cursor-pointer hover:border-indigo-400 transition-colors">
              <UploadCloud className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-400 text-center leading-tight">
                Drop PDF or Click to Upload
              </span>
              <input type="file" className="hidden" />
            </label>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-semibold text-gray-600">
              Description
            </label>
            <textarea
              placeholder="Detailed instructions for students..."
              rows={3}
              className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-3 py-2.5 outline-none resize-none placeholder-gray-400"
            />
          </div>

          {/* Save Button */}
          <button className="w-full mt-1 py-3 bg-[var(--color-primary)] hover:bg-[#2f2b6e] text-white text-sm font-bold rounded-2xl transition-all shadow-md">
            Save Homework
          </button>
        </div>

        {/* ── Right: Recent Assignments Table ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] flex flex-col">
          {/* Table Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-[#1e1e2d]">
              Recent Assignments
            </h2>
            <div className="flex items-center gap-2 text-gray-400">
              <SlidersHorizontal className="w-4 h-4 cursor-pointer hover:text-gray-600 transition-colors" />
              <MoreVertical className="w-4 h-4 cursor-pointer hover:text-gray-600 transition-colors" />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                    Class & Section
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                    Subject
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                    Homework Date
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-6">
                    Submission Date
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors"
                  >
                    {/* Class & Section */}
                    <td className="py-4 pr-6">
                      <div className="font-bold text-[#1e1e2d] text-sm leading-tight">
                        {a.grade}
                      </div>
                      <div className="text-gray-400 text-xs mt-0.5">
                        {a.section}
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="py-4 pr-6">
                      <span
                        className="text-sm font-semibold bg-slate-200 p-1 rounded-xl" 
                        style={{ color: a.subjectColor }}
                      >
                        {a.subject}
                      </span>
                    </td>

                    {/* Homework Date */}
                    <td className="py-4 pr-6">
                      <span className="text-sm text-gray-600">
                        {a.homeworkDate}
                      </span>
                    </td>

                    {/* Submission Date */}
                    <td className="py-4 pr-6">
                      <span className="text-sm text-gray-600">
                        {a.submissionDate}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-4">
                      <StatusBadge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-400">
              Showing {assignments.length} of 42 assignments
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="text-sm text-gray-500 hover:text-gray-700 px-2 py-1 transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`w-8 h-8 rounded-full text-sm font-semibold transition-all ${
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
                className="text-sm text-gray-500 hover:text-gray-700 px-2 py-1 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating Chat Button ── */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-300 transition-all hover:scale-110 z-50">
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
}