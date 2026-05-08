import { useState } from "react";

interface Student {
  id: string;
  initials: string;
  color: string;
  name: string;
  rollNo: string;
  physical: string | null;
  visual: string | null;
  performing: string | null;
  health: string | null;
  status: "graded" | "pending";
}

const initialStudents: Student[] = [
  { id: "1", initials: "AJ", color: "#eef2fc", name: "Adrian Jenkins", rollNo: "Roll No: 104522", physical: "A+", visual: "A", performing: "B+", health: "A+", status: "graded" },
  { id: "2", initials: "BT", color: "#fee2e2", name: "Beatrix Thorne", rollNo: "Roll No: 104523", physical: "PENDING", visual: "B", performing: "A", health: "PENDING", status: "pending" },
  { id: "3", initials: "CW", color: "#eef2fc", name: "Caleb Wright", rollNo: "Roll No: 104524", physical: "A", visual: "A+", performing: "C+", health: "B+", status: "graded" },
  { id: "4", initials: "DC", color: "#f3f4f6", name: "Daniel Choi", rollNo: "Roll No: 104525", physical: "B-", visual: "B+", performing: "PENDING", health: "A", status: "pending" },
];

const gradeColor = (g: string | null) => {
  if (!g) return "bg-[#f4f7fe] text-gray-400";
  if (g === "PENDING") return "bg-[#f4f7fe] text-gray-400";
  if (g.startsWith("A")) return "bg-[#dcfce7] text-[#16a34a]";
  return "bg-[#eef2fc] text-[#1304ac]";
};

export default function CoCurricularAssessment() {
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("Term 2 (2023-24)");
  const [grade, setGrade] = useState("Grade 9");
  const [section, setSection] = useState("Section A (Merlin)");
  const [page, setPage] = useState(1);

  const filtered = initialStudents.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.includes(search)
  );

  const Select = ({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: string[] }) => (
    <div className="bg-white rounded-[24px] shadow-sm px-6 py-4 flex-1 min-w-[200px]">
      <label className="text-[9px] font-bold tracking-widest text-gray-400 uppercase block mb-1">{label}</label>
      <div className="relative">
        <select value={value} onChange={e => onChange(e.target.value)}
          className="appearance-none bg-[#f4f7fe] rounded-[16px] pl-4 pr-10 py-2.5 text-[13px] font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1304ac] cursor-pointer w-full border-none transition-colors">
          {opts.map(o => <option key={o}>{o}</option>)}
        </select>
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[20px]">keyboard_arrow_down</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-8 font-sans">
      {/* Page header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-[14px] font-bold text-gray-600 mb-1">Co-Curricular Assessment</p>
          <p className="text-[13px] text-gray-400 max-w-md font-medium leading-relaxed">Record student performance for Term 2 activities across sports, arts, and civic engagement.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3.5 bg-[#eef2fc] text-[#1304ac] rounded-full text-[14px] font-bold hover:bg-[#e4ebfa] transition-colors">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'wght' 300" }}>download</span>
            Export Blank Template
          </button>
          <button className="flex items-center gap-2 px-6 py-3.5 bg-[#1304ac] text-white rounded-full text-[14px] font-bold hover:bg-[#0f038c] transition-colors shadow-md shadow-[#1304ac]/20">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>save</span>
            Save Draft
          </button>
        </div>
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-stretch gap-4 mb-8">
        <Select label="ACADEMIC TERM" value={term} onChange={setTerm} opts={["Term 2 (2023-24)", "Term 1 (2023-24)", "Term 3 (2022-23)"]} />
        <Select label="CLASS / GRADE" value={grade} onChange={setGrade} opts={["Grade 9", "Grade 10", "Grade 11"]} />
        <Select label="SECTION" value={section} onChange={setSection} opts={["Section A (Merlin)", "Section B", "Section C"]} />
        
        <div className="bg-[#eef2fc] rounded-[24px] px-6 py-4 flex items-center gap-4 ml-auto shrink-0 shadow-sm">
          <div className="w-[42px] h-[42px] rounded-full bg-[#1304ac] flex items-center justify-center text-white shrink-0">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
          </div>
          <div>
            <p className="text-[16px] font-bold text-[#0b0f19] leading-tight">32 Students</p>
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mt-0.5">ENROLLED IN SECTION</p>
          </div>
        </div>
      </div>

      {/* Student table */}
      <div className="bg-white rounded-[24px] shadow-sm mb-8 pb-4">
        {/* Search + legend */}
        <div className="px-8 py-6 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-[320px]">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search students by name or ID..."
              className="w-full pl-12 pr-4 py-3 bg-[#f4f7fe] rounded-full text-[13px] font-medium text-gray-700 placeholder-gray-400 border-none focus:outline-none focus:ring-2 focus:ring-[#1304ac] transition-colors"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#eef2fc] px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1304ac]"></span>
              <span className="text-[10px] text-[#1304ac] font-bold">18 Completed</span>
            </div>
            <div className="flex items-center gap-2 bg-[#f4f7fe] px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
              <span className="text-[10px] text-gray-400 font-bold">14 Pending</span>
            </div>
          </div>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-12 px-8 py-4 border-b border-gray-100 text-[11px] font-bold tracking-wide text-gray-400">
          <div className="col-span-3">Student Name</div>
          <div className="col-span-2 text-center">Physical Ed.</div>
          <div className="col-span-2 text-center">Visual Arts</div>
          <div className="col-span-2 text-center">Performing Arts</div>
          <div className="col-span-2 text-center">Health & Wellness</div>
          <div className="col-span-1 text-right">Action</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-50/50">
          {filtered.map((s) => (
            <div key={s.id} className="grid grid-cols-12 px-8 py-5 items-center hover:bg-gray-50/50 transition-colors">
              <div className="col-span-3 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 text-[#1304ac]" style={{ backgroundColor: s.color }}>
                  {s.initials}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0b0f19] mb-0.5">{s.name}</p>
                  <p className="text-[11px] font-bold text-gray-400">{s.rollNo}</p>
                </div>
              </div>
              {[s.physical, s.visual, s.performing, s.health].map((g, gi) => (
                <div key={gi} className="col-span-2 flex justify-center">
                  <span className={`inline-flex items-center justify-center min-w-[36px] px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider ${gradeColor(g)}`}>
                    {g || "PENDING"}
                  </span>
                </div>
              ))}
              <div className="col-span-1 flex justify-end">
                  <button className="text-[12px] font-bold text-[#1304ac] hover:text-[#0f038c] whitespace-nowrap transition-colors">
                    Enter Grades
                  </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="px-8 py-6 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">SHOWING 4 OF 32 STUDENTS</span>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#f4f7fe] text-gray-400 hover:bg-gray-100 transition-colors">
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            {[1, 2, 3].map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-bold transition-colors ${p === page ? "bg-[#1304ac] text-white" : "bg-[#f4f7fe] text-gray-500 hover:bg-gray-100"}`}>
                {p}
              </button>
            ))}
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#f4f7fe] text-gray-400 hover:bg-gray-100 transition-colors">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
        {/* Grading Policy */}
        <div className="bg-[#302c70] rounded-[24px] p-8 relative overflow-hidden shadow-xl shadow-[#302c70]/10 flex flex-col items-start justify-center">
          <h3 className="text-indigo-300 font-bold text-[10px] uppercase tracking-widest mb-4">GRADING POLICY</h3>
          <p className="text-[14px] text-indigo-100 mb-8 leading-relaxed font-medium max-w-[280px]">
            Grades are calculated based on Attendance (30%), Participation (40%), and Skill Milestone (30%). Final approval required by HOD.
          </p>
          <button className="px-8 py-3 bg-white text-[#302c70] rounded-full text-[14px] font-bold hover:bg-gray-50 transition-colors shadow-sm">
            View Details
          </button>
          
          <span className="material-symbols-outlined absolute -bottom-6 -right-6 text-[180px] text-white/5 pointer-events-none" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
        </div>

        {/* Review & Submit */}
        <div className="bg-white rounded-[24px] shadow-sm p-8 flex items-center justify-between">
          <div className="flex-1 mr-12">
            <h3 className="text-[18px] font-bold text-[#0b0f19] mb-2">Review & Submit</h3>
            <p className="text-[13px] text-gray-500 font-medium leading-relaxed max-w-sm mb-8">
              Confirm all entries before submitting to the Academic Coordinator.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex-1 max-w-[200px]">
                <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-2">SECTION PROGRESS</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2.5 bg-[#f4f7fe] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1304ac] rounded-full transition-all duration-700" style={{ width: `56%` }} />
                  </div>
                  <span className="text-[14px] font-bold text-[#0b0f19]">56%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-12 shrink-0">
            <div className="flex items-center gap-2 bg-[#fef3c7] text-[#d97706] px-5 py-2.5 rounded-full shadow-sm">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <span className="text-[12px] font-bold">14 Missing Entries</span>
            </div>
            
            <button className="px-8 py-4 bg-gray-200 text-white rounded-full text-[14px] font-bold flex items-center gap-2 cursor-not-allowed">
              Submit to Final Board
              <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
