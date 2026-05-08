import { useState } from "react";

interface Student {
  rollNo: string;
  name: string;
  avatar: string;
  attendance: string;
  score: string;
  total: number;
  status: "PASS" | "FAIL";
}

const students: Student[] = [
  { rollNo: "1001", name: "Ethan Sterling", avatar: "👨🏻‍🎓", attendance: "94%", score: "482", total: 500, status: "PASS" },
  { rollNo: "1002", name: "Aria Montgomery", avatar: "👩🏽‍🎓", attendance: "88%", score: "455", total: 500, status: "PASS" },
  { rollNo: "1003", name: "Julian Rossi", avatar: "🧑🏻‍🎓", attendance: "62%", score: "142", total: 500, status: "FAIL" },
];

const termData = [
  { label: "Term 1 (Sept - Nov)", pct: 72, color: "#a5b4fc" },
  { label: "Term 2 (Dec - Feb)", pct: 86, color: "#4f46e5" },
  { label: "Final Term (Mar - May)", pct: 91, color: "#1304ac" },
];

const subjectGrades = [
  { subject: "MATHEMATICS", grade: "A+", sub: "High" },
  { subject: "PHYSICS", grade: "B+", sub: "Med" },
  { subject: "BIOLOGY", grade: "A-", sub: "Stable" },
  { subject: "ENGLISH", grade: "A+", sub: "Peak" },
];

export default function ExaminationReports() {
  const [year, setYear] = useState("2023 - 2024");
  const [term, setTerm] = useState("Final Examinat");
  const [grade, setGrade] = useState("Grade 10");
  const [division, setDivision] = useState("Science - A");

  const Select = ({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: string[] }) => (
    <div className="flex-1 min-w-[140px]">
      <label className="text-[9px] font-bold tracking-widest text-gray-400 uppercase block mb-2">{label}</label>
      <div className="relative">
        <select value={value} onChange={e => onChange(e.target.value)}
          className="appearance-none bg-[#f4f7fe] rounded-[16px] pl-4 pr-10 py-3 text-[13px] font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1304ac] cursor-pointer w-full border-none transition-colors">
          {opts.map(o => <option key={o}>{o}</option>)}
        </select>
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[20px]">expand_more</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-8 font-sans relative pb-24">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-bold text-[#1e1b4b] tracking-tight mb-1">Examination Reports</h1>
          <p className="text-[14px] text-gray-500 font-medium">Review, filter, and export terminal performance metrics across all divisions.</p>
        </div>
        <div className="flex items-center gap-4 bg-white rounded-full px-6 py-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-[#dcfce7] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[#16a34a] text-[20px]">trending_up</span>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Avg. Class Performance</p>
            <p className="text-[20px] font-bold text-[#0b0f19] leading-none">84.2%</p>
          </div>
        </div>
      </div>

      {/* Filters Row */}
      <div className="bg-white rounded-[24px] shadow-sm p-6 mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <Select label="ACADEMIC YEAR" value={year} onChange={setYear} opts={["2023 - 2024", "2022 - 2023"]} />
          <Select label="TERM / SEMESTER" value={term} onChange={setTerm} opts={["Final Examination", "Mid Term", "Unit Test"]} />
          <Select label="GRADE LEVEL" value={grade} onChange={setGrade} opts={["Grade 10", "Grade 9", "Grade 11"]} />
          <Select label="DIVISION" value={division} onChange={setDivision} opts={["Science - A", "Science - B", "Commerce - A"]} />
          <button className="flex items-center gap-2 bg-[#1304ac] text-white rounded-full px-8 py-3 text-[14px] font-bold hover:bg-[#0f038c] transition-colors shadow-md shadow-[#1304ac]/20 ml-auto h-[46px]">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            Apply Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Term-wise Reports */}
        <div className="lg:col-span-2 bg-white rounded-[24px] shadow-sm p-8">
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="text-[16px] font-bold text-[#1e1b4b] mb-1">Term-wise Reports</h2>
              <p className="text-[13px] text-gray-500 font-medium">Comparative analysis of scores across multiple terms.</p>
            </div>
            <span className="material-symbols-outlined text-gray-300 text-[24px]">timeline</span>
          </div>
          <div className="flex flex-col gap-8">
            {termData.map((t) => (
              <div key={t.label}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-[#1e1b4b]">{t.label}</span>
                  <span className="text-[11px] font-bold text-[#1304ac]">{t.pct}% Avg</span>
                </div>
                <div className="h-2.5 bg-[#f4f7fe] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${t.pct}%`, backgroundColor: t.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject-wise */}
        <div className="bg-[#302c70] rounded-[24px] shadow-sm p-8 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-white text-[16px]">subject</span>
            </div>
            <h2 className="text-[16px] font-bold text-white">Subject-wise</h2>
          </div>
          <p className="text-[#a5b4fc] text-[13px] leading-relaxed mb-8 font-medium">
            Breakdown of performance metrics categorized by subject expertise.
          </p>
          <div className="grid grid-cols-2 gap-4 flex-1 mt-auto">
            {subjectGrades.map((sg) => (
              <div key={sg.subject} className="bg-white/10 rounded-full aspect-square flex flex-col items-center justify-center p-4 text-center transition-colors hover:bg-white/15">
                <p className="text-[9px] font-bold tracking-widest text-[#a5b4fc] mb-1">{sg.subject}</p>
                <div className="text-[18px] font-bold text-white leading-tight">
                  {sg.grade} <span className="block text-[12px]">{sg.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.5fr] gap-6">
        {/* Critical Failure Report */}
        <div className="bg-[#fef2f2] rounded-[24px] p-8 flex flex-col">
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 rounded-full bg-[#b91c1c] flex items-center justify-center shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-white text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            </div>
            <span className="text-[10px] font-bold tracking-widest text-[#b91c1c] uppercase mt-1">Action Required</span>
          </div>
          <h3 className="text-[16px] font-bold text-[#b91c1c] mb-3">Critical Failure Report</h3>
          <p className="text-[13px] text-[#b91c1c]/80 font-medium leading-relaxed mb-8">
            12 students scored below 35% in Mathematics. Immediate remedial sessions recommended.
          </p>
          <button className="w-full mt-auto py-3.5 bg-[#b91c1c] hover:bg-[#991b1b] text-white rounded-full text-[14px] font-bold transition-colors shadow-sm">
            View Failure List
          </button>
        </div>

        {/* Student List Table */}
        <div className="bg-white rounded-[24px] shadow-sm flex flex-col">
          <div className="px-8 py-6 flex items-center justify-between border-b border-gray-50/50">
            <h2 className="text-[16px] font-bold text-[#1e1b4b]">Student List: Grade 10 - Science A</h2>
            <div className="flex items-center gap-3">
              <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
                <span className="material-symbols-outlined text-[20px]">filter_list</span>
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
                <span className="material-symbols-outlined text-[20px]">more_vert</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-[1fr_3fr_1.5fr_1.5fr_1fr_1fr] px-8 py-4 border-b border-gray-50/50 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
            <div>Roll No.</div>
            <div>Student Name</div>
            <div>Attendance</div>
            <div>Score</div>
            <div>Status</div>
            <div>Ac...</div>
          </div>

          <div className="flex-1 divide-y divide-gray-50/50 pb-4">
            {students.map((s) => (
              <div key={s.rollNo} className="grid grid-cols-[1fr_3fr_1.5fr_1.5fr_1fr_1fr] px-8 py-4 items-center hover:bg-gray-50/50 transition-colors">
                <div className="text-[13px] font-bold text-[#1304ac]">{s.rollNo}</div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#f4f7fe] flex items-center justify-center text-[18px]">
                    {s.avatar}
                  </div>
                  <span className="text-[14px] font-bold text-[#0b0f19]">{s.name}</span>
                </div>
                <div className="text-[13px] font-medium text-gray-500">{s.attendance}</div>
                <div className="text-[13px] font-bold text-[#0b0f19]">{s.score}/{s.total}</div>
                <div>
                  <span className={`inline-flex px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest ${s.status === "PASS" ? "bg-[#dcfce7] text-[#16a34a]" : "bg-[#fee2e2] text-[#ef4444]"}`}>
                    {s.status}
                  </span>
                </div>
                <div className="flex justify-start">
                  <button className="text-[12px] font-bold text-[#1304ac] hover:underline">
                    Re...
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="px-8 pb-6 mt-auto">
             <div className="h-2.5 bg-[#f4f7fe] rounded-full overflow-hidden w-full relative">
                <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-[#a5b4fc]/40 rounded-full" />
             </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="absolute bottom-8 right-8 w-14 h-14 bg-[#1304ac] hover:bg-[#0f038c] text-white rounded-full shadow-lg shadow-[#1304ac]/30 flex items-center justify-center transition-transform hover:scale-105 z-10">
        <span className="material-symbols-outlined text-[24px]">download</span>
      </button>
    </div>
  );
}