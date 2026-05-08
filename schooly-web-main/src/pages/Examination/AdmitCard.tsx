import { useState } from "react";

type Status = "Generated" | "Pending";

interface Student {
  rollNo: string;
  name: string;
  initials: string;
  status: Status;
  color: string;
  grade: string;
  section: string;
}

interface ExamSchedule {
  date: string;
  subject: string;
  time: string;
}

const students: Student[] = [
  { rollNo: "102401", name: "Adrian Agreste", initials: "AA", status: "Generated", color: "#6366f1", grade: "10", section: "A" },
  { rollNo: "102402", name: "Diane Castillo", initials: "DC", status: "Pending", color: "#06b6d4", grade: "10", section: "A" },
  { rollNo: "102403", name: "Ethan Knight", initials: "EK", status: "Generated", color: "#10b981", grade: "10", section: "A" },
  { rollNo: "102404", name: "Fiona Lane", initials: "FL", status: "Generated", color: "#f59e0b", grade: "10", section: "A" },
];

const schedule: ExamSchedule[] = [
  { date: "March 12", subject: "Mathematics", time: "09:00 AM" },
  { date: "March 14", subject: "English Lit.", time: "09:00 AM" },
  { date: "March 18", subject: "Physics", time: "01:30 PM" },
];

export default function AdmitCardGeneration() {
  const [selectedStudent, setSelectedStudent] = useState<Student>(students[0]);
  const [examTerm, setExamTerm] = useState("Final Term 2023-24");
  const [examName, setExamName] = useState("Annual Assessments");
  const [classVal, setClassVal] = useState("Grade 10");
  const [section, setSection] = useState("All Sections");
  const [page, setPage] = useState(1);

  const totalPages = 4;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top bar */}
      <div className="px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-blue-600 tracking-tight">Admit Card Generation</h1>
          <p className="text-md text-blue-500 mt-0.5">Configure and issue hall tickets for upcoming examinations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-purple-700 bg-white text-sm font-medium hover:bg-slate-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Bulk Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Release All
          </button>
        </div>
      </div>

      <div className="px-8 py-6 max-w-7xl mx-auto">
        {/* Filters */}
        <div className="bg-white rounded-lg border border-slate-200 p-5 mb-6 shadow-sm">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "EXAM TERM", value: examTerm, setter: setExamTerm, opts: ["Final Term 2023-24", "Mid Term 2023-24"] },
              { label: "EXAM NAME", value: examName, setter: setExamName, opts: ["Annual Assessments", "Unit Test"] },
              { label: "CLASS", value: classVal, setter: setClassVal, opts: ["Grade 10", "Grade 9", "Grade 11"] },
              { label: "SECTION", value: section, setter: setSection, opts: ["All Sections", "Section A", "Section B"] },
            ].map(({ label, value, setter, opts }) => (
              <div key={label}>
                <label className="text-[10px] font-bold tracking-widest text-purple-700 uppercase block mb-1.5">{label}</label>
                <div className="relative">
                  <select
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    className="w-full appearance-none border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent cursor-pointer"
                  >
                    {opts.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <svg className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-5 gap-6">
          {/* Student Roster */}
          <div className="col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-purple-800">Student Roster</h2>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">42 STUDENTS FOUND</span>
            </div>

            {/* Table header */}
            <div className="grid grid-cols-12 px-6 py-3 border-b border-slate-100 bg-slate-50">
              <div className="col-span-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Roll No.</div>
              <div className="col-span-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Student Name</div>
              <div className="col-span-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase">Status</div>
              <div className="col-span-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase text-right">Actions</div>
            </div>

            {/* Rows */}
            {students.map((s) => (
              <div
                key={s.rollNo}
                onClick={() => setSelectedStudent(s)}
                className={`grid grid-cols-12 px-6 py-4 border-b border-slate-100 items-center cursor-pointer transition-colors ${selectedStudent.rollNo === s.rollNo ? "bg-indigo-50" : "hover:bg-slate-50"}`}
              >
                <div className="col-span-3 text-sm font-semibold text-indigo-600">{s.rollNo}</div>
                <div className="col-span-4 flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: s.color }}
                  >
                    {s.initials}
                  </div>
                  <span className="text-sm font-medium text-slate-700">{s.name}</span>
                </div>
                <div className="col-span-3">
                  {s.status === "Generated" ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Generated
                    </span>
                  ) : (
                    <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition-colors">
                      Generate
                    </button>
                  )}
                </div>
                <div className="col-span-2 flex justify-end gap-2">
                  {s.status === "Generated" && (
                    <>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}

            {/* Pagination */}
            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-xs text-slate-400">PAGE {page} OF {totalPages}</span>
              <div className="flex gap-1">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 transition-colors"
                  disabled={page === 1}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 transition-colors"
                  disabled={page === totalPages}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-base font-bold text-purple-800">Live Preview</h2>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Customize Template
                </button>
              </div>

              {/* Admit Card */}
              <div className="p-4">
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
                  {/* Card header */}
                  <div className="bg-indigo-700 px-5 py-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-black text-xl tracking-wide leading-tight">SCHOLAR SLATE<br />INTERNATIONAL</h3>
                      <p className="text-indigo-300 text-sm tracking-widest mt-1">ANNUAL EXAMINATION 2024</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold border-2 border-indigo-300">
                      {selectedStudent.initials}
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="bg-white px-5 py-4">
                    <div className="flex gap-4 items-start">
                      {/* Avatar */}
                      <div className="relative shrink-0">
                        <div
                          className="w-20 h-20 flex items-center justify-center text-white text-lg font-bold"
                          style={{ backgroundColor: selectedStudent.color }}
                        >
                          {selectedStudent.initials}
                        </div>
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                          VERIFIED
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 pt-1">
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Candidate Name</p>
                        <p className="text-sm font-black text-slate-800 tracking-wide mt-0.5">{selectedStudent.name.toUpperCase()}</p>
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div>
                            <p className="text-[9px] text-slate-400 uppercase tracking-widest font-medium">Roll Number</p>
                            <p className="text-sm font-bold text-slate-700 mt-0.5">{selectedStudent.rollNo}</p>
                          </div>
                          <div>
                            <p className="text-[9px] text-slate-400 uppercase tracking-widest font-medium">Grade & Sec</p>
                            <p className="text-sm font-bold text-slate-700 mt-0.5">{selectedStudent.grade} - {selectedStudent.section}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Schedule */}
                    <div className="mt-5">
                      <div className="border border-slate-100 rounded-lg overflow-hidden">
                        <div className="grid grid-cols-[1.2fr_2fr_1fr] px-4 py-3 bg-white border-b border-slate-100">
                          {["Date", "Subject", "Time"].map((h, idx) => (
                            <p key={h} className={`text-[10px] font-bold text-slate-700 uppercase tracking-wide ${idx === 2 ? 'text-right' : 'text-left'}`}>{h}</p>
                          ))}
                        </div>
                        <div className="divide-y divide-slate-100 bg-white">
                          {schedule.map((row, i) => (
                            <div key={i} className="grid grid-cols-[1.2fr_2fr_1fr] px-4 py-3 items-center hover:bg-slate-50/50 transition-colors">
                              <p className="text-[12px] text-slate-700 font-semibold">{row.date}</p>
                              <p className="text-[12px] text-indigo-700 font-bold">{row.subject}</p>
                              <p className="text-[12px] text-slate-600 font-medium text-right">{row.time}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card actions */}
              <div className="px-4 pb-4 flex gap-3">
                <button className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm text-indigo-600 bold  hover:bg-slate-50 transition-colors">
                  Download PDF
                </button>
                <button className="flex-1 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
                  Print Document
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}