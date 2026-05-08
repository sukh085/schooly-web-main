import { useState } from "react";
import {
  ChevronDown,
  Plus,
  Search,
  Upload,
  Download,
  Printer,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FlaskConical,
  BookMarked,
  Monitor,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type StatusColor = "green" | "orange" | "blue";

interface ClassworkEntry {
  id: number;
  grade: string;
  section: string;
  subject: string;
  subjectIcon: React.ReactNode;
  subjectIconBg: string;
  assigned: string;
  due: string;
  statusColor: StatusColor;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const classworkData: ClassworkEntry[] = [
  {
    id: 1,
    grade: "Grade 10",
    section: "Section A",
    subject: "Mathematics",
    subjectIcon: <BookOpen className="w-3.5 h-3.5" />,
    subjectIconBg: "bg-indigo-100 text-indigo-600",
    assigned: "Oct 24, 2023",
    due: "Oct 25, 2023",
    statusColor: "green",
  },
  {
    id: 2,
    grade: "Grade 12",
    section: "Section C",
    subject: "Physics",
    subjectIcon: <FlaskConical className="w-3.5 h-3.5" />,
    subjectIconBg: "bg-blue-100 text-blue-500",
    assigned: "Oct 23, 2023",
    due: "Oct 24, 2023",
    statusColor: "orange",
  },
  {
    id: 3,
    grade: "Grade 10",
    section: "Section A",
    subject: "Literature",
    subjectIcon: <BookMarked className="w-3.5 h-3.5" />,
    subjectIconBg: "bg-red-100 text-red-500",
    assigned: "Oct 22, 2023",
    due: "Oct 23, 2023",
    statusColor: "green",
  },
  {
    id: 4,
    grade: "Grade 11",
    section: "Section B",
    subject: "Computing",
    subjectIcon: <Monitor className="w-3.5 h-3.5" />,
    subjectIconBg: "bg-purple-100 text-purple-500",
    assigned: "Oct 21, 2023",
    due: "Oct 22, 2023",
    statusColor: "green",
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────

const statusConfig: Record<StatusColor, { dot: string; pill: string; label: string }> = {
  green:  { dot: "bg-green-500",  pill: "bg-green-50 text-green-600 border-green-100",   label: "Submitted" },
  orange: { dot: "bg-orange-400", pill: "bg-orange-50 text-orange-500 border-orange-100", label: "Pending"   },
  blue:   { dot: "bg-blue-500",   pill: "bg-blue-50 text-blue-500 border-blue-100",       label: "Reviewed"  },
};

function StatusDot({ color }: { color: StatusColor }) {
  const { dot, pill, label } = statusConfig[color];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${pill}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
      {label}
    </span>
  );
}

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
          defaultValue={defaultValue ?? options[0]}
          className="w-full appearance-none bg-slate-100 border border-slate-200 text-gray-700 text-sm rounded-xl px-3 py-2.5 pr-8 outline-none cursor-pointer focus:border-indigo-400 transition-colors"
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

// ─── Form Select ──────────────────────────────────────────────────────────────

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
    <div className="flex flex-col gap-1">
      <label className="text-[12px] font-semibold text-gray-600">{label}</label>
      <div className="relative">
        <select
          defaultValue={defaultValue ?? options[0]}
          className="w-full appearance-none bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-3 py-2.5 pr-7 outline-none cursor-pointer"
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

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ClassWork() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;
  const totalRecords = 28;

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
        <span className="hover:text-indigo-600 cursor-pointer transition-colors">
          Academic
        </span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-indigo-600 font-semibold">
          Classwork Management
        </span>
      </div>

      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[28px] font-bold text-[#1e1e2d]">Classwork</h1>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-semibold rounded-full transition-all shadow-md shadow-indigo-200 whitespace-nowrap">
          <Plus className="w-4 h-4" />
          Add Classwork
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
          options={["A - Science", "B - Commerce", "C - Arts"]}
          defaultValue="A - Science"
        />
        <SelectField
          label="Subject"
          options={["Mathematics", "Physics", "Chemistry", "Literature"]}
          defaultValue="Mathematics"
        />

        {/* Start Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Start Date
          </label>
          <input
            type="date"
            className="bg-slate-100 border border-slate-200 text-gray-700 text-sm rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 transition-colors cursor-pointer"
          />
        </div>

        {/* End Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            End Date
          </label>
          <input
            type="date"
            className="bg-slate-100 border border-slate-200 text-gray-700 text-sm rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 transition-colors cursor-pointer"
          />
        </div>

        {/* Quick Search */}
        <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Quick Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Topic name..."
              className="w-full bg-white border border-gray-200 text-gray-700 text-sm rounded-xl pl-9 pr-3 py-2.5 outline-none focus:border-indigo-400 transition-colors"
            />
          </div>
        </div>

        {/* Filter Icon */}
        <button className="p-2.5 border border-gray-200 rounded-xl text-gray-400 hover:text-indigo-600 hover:border-indigo-300 transition-colors">
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
        {/* ── Left: Assign New Classwork Form ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.06)] flex flex-col gap-4 h-fit">
          {/* Form Title */}
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-lg bg-[#eef2ff] flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            </div>
            <h2 className="text-base font-bold text-[#1e1e2d]">
              Assign New Classwork
            </h2>
          </div>

          {/* Class & Section */}
          <div className="grid grid-cols-2 gap-3 ">
            <FormSelect
              label="Class"
              options={["Grade 10", "Grade 11", "Grade 12"]}
              defaultValue="Grade 10"
            />
            <FormSelect
              label="Section"
              options={["Section A", "Section B", "Section C"]}
              defaultValue="Section A"
            />
          </div>

          {/* Subject */}
          <FormSelect
            label="Subject"
            options={["Mathematics", "Physics", "Chemistry", "Literature"]}
            defaultValue="Mathematics"
          />

          {/* Classwork Date & Submission Date */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-gray-600">
                Classwork Date
              </label>
              <input
                type="date"
                className="w-full bg-[#f4f7ff] text-gray-500 text-sm rounded-xl px-3 py-2.5 outline-none cursor-pointer"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-gray-600">
                Submission Date
              </label>
              <input
                type="date"
                className="w-full bg-[#f4f7ff] text-gray-500 text-sm rounded-xl px-3 py-2.5 outline-none cursor-pointer"
              />
            </div>
          </div>

          {/* File Upload */}
          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-semibold text-gray-600">
              File Upload (Worksheets)
            </label>
            <label className="flex flex-col items-center justify-center gap-2 bg-[#f4f7ff] border-2 border-dashed border-indigo-200 rounded-xl px-4 py-6 cursor-pointer hover:border-indigo-400 transition-colors group">
              <Upload className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 transition-colors" />
              <p className="text-xs text-gray-400 text-center">
                Drag & drop or{" "}
                <span className="text-indigo-500 font-semibold underline underline-offset-2">
                  browse
                </span>
              </p>
              <input type="file" className="hidden" />
            </label>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-semibold text-gray-600">
              Description
            </label>
            <textarea
              placeholder="Enter classwork instructions..."
              rows={3}
              className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-3 py-2.5 outline-none resize-none placeholder-gray-400"
            />
          </div>

          {/* Save Button */}
          <button className="w-full mt-1 py-3 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-bold rounded-2xl transition-all shadow-md shadow-indigo-200 flex items-center justify-center gap-2">
            <span className="text-base">💾</span>
            Save Classwork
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
              <button className="p-1.5 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-1.5 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                    Class / Sec
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                    Subject
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                    Assigned
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pr-4">
                    Due
                  </th>
                  <th className="pb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Stat
                  </th>
                </tr>
              </thead>
              <tbody>
                {classworkData.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-gray-50 hover:bg-[#f8faff] transition-colors"
                  >
                    {/* Class / Section */}
                    <td className="py-4 pr-4">
                      <div className="font-bold text-[#1e1e2d] text-sm leading-tight">
                        {entry.grade}
                      </div>
                      <div className="text-gray-400 text-xs mt-0.5">
                        {entry.section}
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${entry.subjectIconBg}`}
                        >
                          {entry.subjectIcon}
                        </span>
                        <span className="text-sm font-semibold text-gray-700">
                          {entry.subject}
                        </span>
                      </div>
                    </td>

                    {/* Assigned */}
                    <td className="py-4 pr-4">
                      <span className="text-sm text-gray-600">
                        {entry.assigned}
                      </span>
                    </td>

                    {/* Due */}
                    <td className="py-4 pr-4">
                      <span className="text-sm text-gray-600">{entry.due}</span>
                    </td>

                    {/* Status */}
                    <td className="py-4">
                      <StatusDot color={entry.statusColor} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-400">
              Showing 1–{classworkData.length} of {totalRecords} records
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
    </div>
  );
}