import { useState } from "react";

interface Student {
  id: string;
  initials: string;
  color: string;
  name: string;
  rollNo: string;
  studentId: string;
  marks: string;
  attendance: "Present" | "Absent";
  remarks: string;
}

const initialStudents: Student[] = [
  { id: "1", initials: "AA", color: "#eef2fc", name: "Aditi Agarwal", rollNo: "1001", studentId: "ID: SCH2024-001", marks: "00", attendance: "Present", remarks: "Add feedback..." },
  { id: "2", initials: "BJ", color: "#fef3c7", name: "Benjamin Joshua", rollNo: "1002", studentId: "ID: SCH2024-042", marks: "88", attendance: "Present", remarks: "Excellent logical" },
  { id: "3", initials: "CM", color: "#ffedd5", name: "Catherine Miller", rollNo: "1003", studentId: "ID: SCH2024-718", marks: "--", attendance: "Absent", remarks: "Medical Leave" },
  { id: "4", initials: "DW", color: "#fee2e2", name: "David Watson", rollNo: "1004", studentId: "ID: SCH2024-056", marks: "62", attendance: "Present", remarks: "Add feedback..." },
];

export default function MarksEntry() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [term, setTerm] = useState("FinalExamination");
  const [examName, setExamName] = useState("Theory Assessment");
  const [cls, setCls] = useState("Grade 10");
  const [section, setSection] = useState("Section A");
  const [subject, setSubject] = useState("Mathematics");
  const [currentPage, setCurrentPage] = useState(1);

  const updateMarks = (id: string, val: string) => {
    setStudents((s) => s.map((st) => (st.id === id ? { ...st, marks: val } : st)));
  };

  const toggleAttendance = (id: string, val: "Present" | "Absent") => {
    setStudents((s) => s.map((st) => (st.id === id ? { ...st, attendance: val } : st)));
  };

  const updateRemarks = (id: string, val: string) => {
    setStudents((s) => s.map((st) => (st.id === id ? { ...st, remarks: val } : st)));
  };

  const avg = "74.2";
  const highest = "98.0";
  const below40 = "3";
  const passRate = 75;

  const pages = [1, 2, 3, "...", 5];

  const SelectField = ({ label, value, onChange, options, className = "" }: { label: string; value: string; onChange: (v: string) => void; options: string[]; className?: string }) => (
    <div className="min-w-0">
      <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase block mb-2">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none bg-[#f4f7fe] rounded-[16px] px-4 py-3 text-[13px] font-bold text-gray-700 pr-10 focus:outline-none focus:ring-2 focus:ring-[#1304ac] focus:border-transparent cursor-pointer border-none transition-colors ${className}`}
        >
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[20px]">keyboard_arrow_down</span>
      </div>
    </div>
  );

  // SVG donut
  const radius = 36;
  const circ = 2 * Math.PI * radius;
  const filled = (passRate / 100) * circ;

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-8 font-sans">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] font-bold text-gray-400 mb-2">
        <span>Examinations</span>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-[#1304ac]">Marks Entry</span>
      </div>

      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-[32px] font-bold text-[#0b0f19] tracking-tight">Marks Entry</h1>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white rounded-full text-[14px] font-bold text-[#1304ac] hover:bg-gray-50 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Bulk Update
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#1304ac] text-white rounded-full text-[14px] font-bold hover:bg-[#0f038c] transition-colors shadow-md shadow-[#1304ac]/20">
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Add Marks
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-[24px] shadow-sm p-6 mb-6">
        <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr_auto] gap-4 items-end">
          <SelectField label="Term" value={term} onChange={setTerm} options={["Final Examination", "Mid Term", "Unit Test"]} />
          <SelectField label="Exam Name" value={examName} onChange={setExamName} options={["Theory Assessment", "Practical", "Written"]} />
          <SelectField label="Class" value={cls} onChange={setCls} options={["Grade 10", "Grade 9", "Grade 11"]} />
          <SelectField label="Section" value={section} onChange={setSection} options={["Section A", "Section B", "Section C"]} />
          <SelectField label="Subject" value={subject} onChange={setSubject} options={["Mathematics", "Physics", "English", "Chemistry"]} />
          <div className="flex justify-end h-[45px]">
            <button className="w-[45px] h-full flex items-center justify-center rounded-[16px] bg-[#eef2fc] text-[#1304ac] hover:bg-[#e4ebfa] transition-colors">
              <span className="material-symbols-outlined text-[20px]">filter_list</span>
            </button>
          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-[24px] shadow-sm mb-6 pb-2">
        {/* Header */}
        <div className="px-8 py-6 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-4">
            <h2 className="text-[20px] font-bold text-[#0b0f19]">Student List</h2>
            <span className="text-[12px] font-bold text-[#1304ac] bg-[#eef2fc] px-3 py-1 rounded-full">42 Students</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-gray-400 font-bold">
            Auto-saving enabled
            <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
          </div>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-12 px-8 py-4 border-b border-gray-100 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
          <div className="col-span-3">Student Details</div>
          <div className="col-span-1">Roll No</div>
          <div className="col-span-2">Marks Obtained<br /><span className="text-[9px] font-medium normal-case">(Max: 100)</span></div>
          <div className="col-span-2">Attendance Status</div>
          <div className="col-span-3">Remarks</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-50">
          {students.map((s) => {
            const isDash = s.marks === "--";
            const isZero = s.marks === "00";
            return (
              <div key={s.id} className="grid grid-cols-12 px-8 py-5 items-center hover:bg-gray-50/50 transition-colors">
                {/* Student */}
                <div className="col-span-3 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 text-gray-700" style={{ backgroundColor: s.color }}>
                    {s.initials}
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#0b0f19] mb-0.5">{s.name}</p>
                    <p className="text-[11px] font-bold text-gray-400">{s.studentId}</p>
                  </div>
                </div>

                {/* Roll No */}
                <div className="col-span-1 text-[14px] font-bold text-[#0b0f19]">{s.rollNo}</div>

                {/* Marks */}
                <div className="col-span-2">
                  <input
                    value={s.marks}
                    onChange={(e) => updateMarks(s.id, e.target.value)}
                    className={`w-[80px] rounded-full px-2 py-2.5 text-[14px] font-bold text-center focus:outline-none transition-colors ${
                      isDash 
                        ? 'bg-[#f4f7fe] text-gray-400 border-none' 
                        : isZero 
                          ? 'bg-[#eef2fc] text-[#1304ac] border-none' 
                          : 'bg-white border-2 border-[#eef2fc] text-[#1304ac]'
                    }`}
                    maxLength={3}
                  />
                </div>

                {/* Attendance */}
                <div className="col-span-2 flex items-center gap-3">
                  <button
                    onClick={() => toggleAttendance(s.id, "Present")}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-bold transition-colors ${s.attendance === "Present" ? "bg-[#dcfce7] text-[#16a34a]" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    Present
                  </button>
                  <button
                    onClick={() => toggleAttendance(s.id, "Absent")}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-bold transition-colors ${s.attendance === "Absent" ? "bg-[#fee2e2] text-[#ef4444]" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    Absent
                  </button>
                </div>

                {/* Remarks */}
                <div className="col-span-3 pr-4">
                  <input
                    value={s.remarks}
                    onChange={(e) => updateRemarks(s.id, e.target.value)}
                    className={`w-full text-[13px] bg-transparent focus:outline-none border-none transition-colors ${s.remarks === "Medical Leave" ? "text-[#ef4444] italic font-medium" : s.remarks.startsWith("Add") ? "text-gray-400 italic" : "text-gray-600 italic"}`}
                  />
                </div>

                {/* Actions */}
                <div className="col-span-1 flex justify-end">
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[13px] font-bold text-gray-500">Showing <span className="text-[#0b0f19]">1-10</span> of 42 students</span>
          <div className="flex items-center gap-1.5">
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 transition-colors border border-gray-100">
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            {pages.map((p, i) => (
              <button
                key={i}
                onClick={() => typeof p === "number" && setCurrentPage(p)}
                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-bold transition-colors ${p === currentPage ? "bg-[#1304ac] text-white" : "text-gray-500 hover:bg-gray-100 bg-white border border-gray-100"}`}
              >
                {p}
              </button>
            ))}
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 transition-colors border border-gray-100">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-[1fr_400px] gap-6">
        {/* Class Statistics */}
        <div className="bg-white rounded-[24px] shadow-sm p-8 flex items-center justify-between">
          <div>
            <h3 className="text-[18px] font-bold text-[#0b0f19] mb-1">Class Statistics</h3>
            <p className="text-[13px] font-bold text-gray-400 mb-8">Real-time overview for Grade 10 - Mathematics</p>
            
            <div className="flex items-center gap-12">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Average</p>
                <p className="text-[32px] font-bold text-[#1304ac]">{avg}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Highest</p>
                <p className="text-[32px] font-bold text-[#10b981]">{highest}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Below 40%</p>
                <p className="text-[32px] font-bold text-[#ef4444]">{below40}</p>
              </div>
            </div>
          </div>
          {/* Donut chart */}
          <div className="relative flex items-center justify-center mr-4">
            <svg width="120" height="120" viewBox="0 0 100 100" className="-rotate-90">
              <circle cx="50" cy="50" r={radius} fill="none" stroke="#f4f7fe" strokeWidth="12" />
              <circle
                cx="50" cy="50" r={radius}
                fill="none"
                stroke="#1304ac"
                strokeWidth="12"
                strokeDasharray={`${filled} ${circ - filled}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-[16px] font-bold text-[#1304ac] leading-tight">{passRate}%</span>
              <span className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Entered</span>
            </div>
          </div>
        </div>

        {/* Verify results */}
        <div className="bg-[#302c70] rounded-[24px] p-8 flex flex-col justify-between relative overflow-hidden shadow-xl shadow-[#302c70]/10">
          <div className="relative z-10">
            <h3 className="text-white font-bold text-[20px] mb-2">Need to verify results?</h3>
            <p className="text-indigo-200/80 text-[14px] font-medium leading-relaxed max-w-[250px]">
              Export the current sheet to review offline with departmental heads.
            </p>
          </div>
          <button className="mt-8 flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-full text-[14px] font-bold transition-colors w-fit relative z-10">
            <span className="material-symbols-outlined text-[18px]">upload</span>
            Export as Excel
          </button>
          
          {/* Faint bar chart graphic */}
          <div className="absolute bottom-0 right-6 opacity-10 flex items-end gap-2 pointer-events-none">
             <div className="w-4 h-12 bg-white rounded-t-sm"></div>
             <div className="w-4 h-24 bg-white rounded-t-sm"></div>
             <div className="w-4 h-16 bg-white rounded-t-sm"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
