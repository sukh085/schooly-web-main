import { useState } from "react";
import { Icon } from "../../components/ui/Icon";

interface Student {
  id: string;
  name: string;
  initials: string;
  avatar: string;
  discipline: string;
  punctuality: string;
  cleanliness: string;
  socialSkills: string | number;
  uniform: string;
  leadership: string | number;
}

const initialStudents: Student[] = [
  {
    id: "1",
    name: "Adrian Thompson",
    initials: "AT",
    avatar: "https://i.pravatar.cc/150?img=1",
    discipline: "A",
    punctuality: "B",
    cleanliness: "A",
    socialSkills: 4,
    uniform: "A",
    leadership: 5,
  },
  {
    id: "2",
    name: "Beatrice Miller",
    initials: "BM",
    avatar: "https://i.pravatar.cc/150?img=2",
    discipline: "C",
    punctuality: "A",
    cleanliness: "B",
    socialSkills: 3,
    uniform: "A",
    leadership: 2,
  },
  {
    id: "3",
    name: "Carlos Delgado",
    initials: "CD",
    avatar: "https://i.pravatar.cc/150?img=3",
    discipline: "A",
    punctuality: "A",
    cleanliness: "A",
    socialSkills: 5,
    uniform: "B",
    leadership: 4,
  },
  {
    id: "4",
    name: "Diana Prince",
    initials: "DP",
    avatar: "https://i.pravatar.cc/150?img=4",
    discipline: "B",
    punctuality: "B",
    cleanliness: "C",
    socialSkills: 2,
    uniform: "A",
    leadership: 3,
  },
];

const getGradeColor = (grade: string | number): string => {
  if (typeof grade === "number") {
    return "text-slate-600";
  }
  if (grade === "A") return "text-blue-600 bg-blue-50";
  if (grade === "B") return "text-slate-600 bg-slate-100";
  if (grade === "C") return "text-red-600 bg-red-50";
  return "text-slate-600 bg-slate-100";
};

const getGradeBg = (grade: string | number): string => {
  if (typeof grade === "number") {
    return "bg-white";
  }
  if (grade === "A") return "bg-blue-50";
  if (grade === "B") return "bg-slate-100";
  if (grade === "C") return "bg-red-50";
  return "bg-slate-100";
};

export default function Assessment() {
  const [students] = useState<Student[]>(initialStudents);
  const [selectedClass, setSelectedClass] = useState("Grade 10");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedMonth, setSelectedMonth] = useState("October 2023");
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="w-full bg-background/50">
      {/* Breadcrumb and Header */}
      <div className="px-8 py-6 border-b border-slate-200/50">
        <div className="flex items-end justify-between gap-6 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              <span>Disciplinary</span>
              <Icon name="chevron_right" className="text-xs" />
              <span className="text-primary">Assessment</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight font-headline">
              Student Behavior Assessment
            </h1>
          </div>
          <button className="px-8 py-3 bg-primary hover:bg-blue-700 text-white text-sm font-semibold rounded-full shadow-lg transition-colors flex items-center gap-2 whitespace-nowrap mt-2">
            <Icon name="save" className="text-lg" />
            Save Assessment
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="px-8 py-6 border-b border-slate-200/50 bg-white/50">
        <div className="flex gap-4 items-end">
          {/* Left Div - Class & Section (50%) */}
          <div className="flex-1 grid grid-cols-3 gap-4">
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
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </div>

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
          </div>

          {/* Right Div - Month & Search Button (50%) */}
          <div className="flex-1 flex gap-4 items-end justify-end">
            {/* Search Button */}
            <button className="px-6 py-2.5 bg-inverse-primary hover:bg-blue-700 text-primary text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
              <Icon name="search" className="text-lg" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="px-8 py-8">
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full">
            <thead className="bg-background/50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Student Name
                </th>
                <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Discipline
                </th>
                <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Punctuality
                </th>
                <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Cleanliness
                </th>
                <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Social Skills
                </th>
                <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Uniform
                </th>
                <th className="text-center px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Leadership
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, idx) => (
                <tr
                  key={student.id}
                  className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${
                    idx !== students.length - 1 ? "" : ""
                  }`}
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
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors ${getGradeColor(
                        student.discipline,
                      )} ${getGradeBg(student.discipline)}`}
                    >
                      {student.discipline}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors ${getGradeColor(
                        student.punctuality,
                      )} ${getGradeBg(student.punctuality)}`}
                    >
                      {student.punctuality}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors ${getGradeColor(
                        student.cleanliness,
                      )} ${getGradeBg(student.cleanliness)}`}
                    >
                      {student.cleanliness}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold text-slate-600 bg-white">
                      {student.socialSkills}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors ${getGradeColor(
                        student.uniform,
                      )} ${getGradeBg(student.uniform)}`}
                    >
                      {student.uniform}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold text-slate-600 bg-white">
                      {student.leadership}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing 4 of 32 students in {selectedClass} - {selectedSection}
          </span>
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

      {/* Stats Section */}
      <div className="px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Completion Rate */}
        <div className="px-6 py-6 bg-gradient-to-br bg-white rounded-2xl border border-blue-200/50">
          <div className="flex items-center justify-evenly gap-6">
            <div className="w-12 h-12 rounded-sm bg-inverse-primary flex items-center justify-center shrink-0">
              <Icon name="check_circle" className="text-primary text-2xl" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Completion Rate
              </p>
              <p className="text-3xl font-black text-slate-900 mb-1">84%</p>
              <div className="mt-4 w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: "84%" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Average Rating */}
        <div className="px-6 py-6 bg-gradient-to-br bg-white rounded-2xl border border-emerald-200/50">
          <div className="flex items-center justify-evenly">
            <div className="w-12 h-12 rounded-sm bg-emerald-200 flex items-center justify-center shrink-0">
              <Icon name="trending_up" className="text-emerald-600 text-2xl" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Average Rating
              </p>
              <p className="text-3xl font-black text-slate-900 mb-1">
                4.2<span className="text-lg">/5</span>
              </p>
              <p className="text-xs text-slate-600">
                <span className="text-emerald-600 font-semibold">+0.3</span>{" "}
                from last month
              </p>
            </div>
          </div>
        </div>

        {/* Critical Issues */}
        <div className="px-6 py-6 bg-gradient-to-br bg-primary rounded-2xl border border-blue-700/50">
          <div className="flex items-center justify-evenly">
            <div className="w-12 h-12 rounded-sm bg-white/20 flex items-center justify-center shrink-0">
              <Icon name="warning" className="text-white text-2xl" />
            </div>
            <div>
              <p className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">
                Critical Issues
              </p>
              <p className="text-3xl font-black text-white mb-1">
                03<span className="text-lg"> Students</span>
              </p>
              <p className="text-xs text-blue-100">
                Require immediate intervention
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
