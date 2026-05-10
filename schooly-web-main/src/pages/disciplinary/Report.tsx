import { useState } from "react";
import { Icon } from "../../components/ui/Icon";

interface Student {
  id: string;
  name: string;
  initials: string;
  avatar: string;
  scores: number[];
  rating: "Exemplary" | "Satisfactory" | "Needs Focus";
  ratingColor: string;
  remarks: string;
}

const initialStudents: Student[] = [
  {
    id: "1",
    name: "Julian Weaver",
    initials: "JW",
    avatar: "https://i.pravatar.cc/150?img=1",
    scores: [9, 5, 7, 8],
    rating: "Exemplary",
    ratingColor: "bg-emerald-50 text-emerald-700",
    remarks: "Consistently demonstrate exemplary behavior...",
  },
  {
    id: "2",
    name: "Marcus Avery",
    initials: "MA",
    avatar: "https://i.pravatar.cc/150?img=2",
    scores: [4, 7, 5, 5],
    rating: "Needs Focus",
    ratingColor: "bg-red-50 text-red-700",
    remarks: "Recent decline in disciplinary standards...",
  },
  {
    id: "3",
    name: "Elena Luna",
    initials: "EL",
    avatar: "https://i.pravatar.cc/150?img=3",
    scores: [10, 5, 10, 8],
    rating: "Exemplary",
    ratingColor: "bg-emerald-50 text-emerald-700",
    remarks: "Model student for the institution...",
  },
  {
    id: "4",
    name: "Samuel Tarly",
    initials: "ST",
    avatar: "https://i.pravatar.cc/150?img=4",
    scores: [7, 6, 7, 6],
    rating: "Satisfactory",
    ratingColor: "bg-slate-100 text-slate-700",
    remarks: "Meeting basic institutional standards...",
  },
];

export default function Report() {
  const [selectedClass, setSelectedClass] = useState("Grade 10");
  const [selectedSection, setSelectedSection] = useState("Section A [Elite]");
  const [selectedMonth, setSelectedMonth] = useState("October 2023");
  const [searchStudent, setSearchStudent] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="w-full bg-white/50">
      {/* Breadcrumb and Header */}
      <div className="px-8 py-6 border-b border-slate-200/50">
        <div className="flex items-start justify-between gap-6 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              <span>Disciplinary</span>
              <Icon name="chevron_right" className="text-xs" />
              <span className="text-primary">Report</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight font-headline">
              Disciplinary Performance Report
            </h1>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <button className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2">
              <Icon name="print" className="text-lg" />
              Print
            </button>
            <button className="px-6 py-3 bg-primary hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-lg transition-colors flex items-center gap-2">
              <Icon name="download" className="text-lg" />
              Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="px-8 py-6 border-b border-slate-200/50 bg-white/80">
        <div className="flex gap-4 items-end">
          {/* Left Div - Class & Section (50%) */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            {/* Class */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Class
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              >
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11</option>
                <option value="Grade 12">Grade 12</option>
              </select>
            </div>

            {/* Section */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Section
              </label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              >
                <option value="Section A [Elite]">Section A [Elite]</option>
                <option value="Section B">Section B</option>
                <option value="Section C">Section C</option>
              </select>
            </div>
          </div>

          {/* Right Div - Month & Search */}
          <div className="flex-1 flex gap-4 items-end">
            {/* Month */}
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              >
                <option value="October 2023">October 2023</option>
                <option value="November 2023">November 2023</option>
                <option value="December 2023">December 2023</option>
              </select>
            </div>

            {/* Student Search */}
            <div className="flex-1 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Student Search
              </label>
              <input
                type="text"
                placeholder="Filter by student name..."
                value={searchStudent}
                onChange={(e) => setSearchStudent(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total High Performers */}
          <div className="px-6 py-6 bg-white border border-slate-200 rounded-2xl">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <Icon
                  name="check_circle"
                  className="text-emerald-600 text-2xl"
                />
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-emerald-600">+12%</p>
              </div>
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              Total High Performers
            </p>
            <p className="text-3xl font-black text-slate-900 mb-1">128</p>
            <p className="text-xs text-slate-500">(450)</p>
            <div className="mt-3 h-1 bg-emerald-500 rounded-full w-12" />
          </div>

          {/* Needs Improvement */}
          <div className="px-6 py-6 bg-white border border-slate-200 rounded-2xl">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Icon name="warning" className="text-orange-600 text-2xl" />
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-orange-600">-4%</p>
              </div>
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              Needs Improvement
            </p>
            <p className="text-3xl font-black text-slate-900 mb-1">42</p>
            <p className="text-xs text-slate-500">(students)</p>
            <div className="mt-3 h-1 bg-orange-500 rounded-full w-8" />
          </div>

          {/* Overall Module Health */}
          <div className="px-6 py-6 bg-gradient-to-br bg-primary text-white rounded-2xl">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-bold">Overall Module Health</h3>
            </div>
            <p className="text-4xl font-black mb-2">94.2%</p>
            <p className="text-sm text-blue-100 mb-4">
              System-wide disciplinary adherence is currently above the
              quarterly benchmarks by 21%
            </p>
            <button className="text-sm font-semibold text-blue-200 hover:text-white transition-colors flex items-center gap-2">
              View Deep Insights
              <Icon name="arrow_forward" className="text-lg" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Student Performance Matrix
            </h2>
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
              <Icon name="more_vert" className="text-lg" />
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Student Name
                  </th>
                  <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Parameter Scores
                  </th>
                  <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Overall Rating
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Remarks
                  </th>
                  <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {initialStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {student.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            ID# {student.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {student.scores.map((score, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold bg-slate-100 text-slate-700"
                          >
                            {score}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${student.ratingColor}`}
                      >
                        {student.rating === "Exemplary" && "✓ "}
                        {student.rating === "Needs Focus" && "⚠ "}
                        {student.rating}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {student.remarks}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-primary hover:text-blue-700 font-semibold text-xs uppercase tracking-wider transition-colors">
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Showing 15 of 37 students</span>
            <div className="flex items-center gap-2">
              <button
                disabled
                className="p-2 text-slate-300 hover:bg-slate-100 rounded-lg disabled:opacity-50 transition-colors"
              >
                <Icon name="chevron_left" className="text-xl" />
              </button>
              <button
                onClick={() => setCurrentPage(1)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors ${
                  currentPage === 1
                    ? "bg-primary text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                1
              </button>
              <button
                onClick={() => setCurrentPage(2)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors ${
                  currentPage === 2
                    ? "bg-primary text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                2
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors ${
                  currentPage === 3
                    ? "bg-primary text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                3
              </button>
              <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <Icon name="chevron_right" className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
