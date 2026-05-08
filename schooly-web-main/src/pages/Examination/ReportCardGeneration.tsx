import { useState } from "react";

export default function ReportCardGeneration() {
  const [reportType, setReportType] = useState<"term" | "exam">("term");
  const [term, setTerm] = useState("First Semester 2024");
  const [examName, setExamName] = useState("Final Summative Assessment");
  const [targetClass, setTargetClass] = useState("Grade 10");
  const [section, setSection] = useState("Section A");

  const Select = ({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: string[] }) => (
    <div className="flex-1 min-w-[200px]">
      <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">{label}</label>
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
    <div className="min-h-screen bg-[#f8f9fc] p-8 font-sans">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-bold text-[#1e1b4b] tracking-tight mb-1">Report Card Generation</h1>
          <p className="text-[14px] text-gray-500 font-medium">Configure and issue official academic performance reports.</p>
        </div>
        <div className="flex items-center bg-[#f4f7fe] rounded-full p-1 shadow-sm border border-gray-100">
          <button 
            onClick={() => setReportType("term")}
            className={`px-6 py-2.5 rounded-full text-[13px] font-bold transition-colors ${reportType === "term" ? "bg-white text-[#1304ac] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}>
            Term-wise
          </button>
          <button 
            onClick={() => setReportType("exam")}
            className={`px-6 py-2.5 rounded-full text-[13px] font-bold transition-colors ${reportType === "exam" ? "bg-white text-[#1304ac] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}>
            Exam-wise
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 mb-8">
        {/* Configuration Filters */}
        <div className="bg-white rounded-[24px] shadow-sm p-8 flex flex-col">
          <div className="flex items-center gap-2 mb-8">
            <span className="material-symbols-outlined text-[#1304ac] text-[20px]">tune</span>
            <h2 className="text-[16px] font-bold text-[#1e1b4b]">Configuration Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Select label="ACADEMIC TERM" value={term} onChange={setTerm} opts={["First Semester 2024", "Second Semester 2024"]} />
            <Select label="EXAM NAME" value={examName} onChange={setExamName} opts={["Final Summative Assessment", "Mid Term Assessment"]} />
            <Select label="TARGET CLASS" value={targetClass} onChange={setTargetClass} opts={["Grade 10", "Grade 9", "Grade 11"]} />
            
            <div>
              <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">SECTION / DIVISION</label>
              <div className="flex items-center gap-2">
                {["Section A", "Section B", "Section C"].map((sec) => (
                  <button
                    key={sec}
                    onClick={() => setSection(sec)}
                    className={`flex-1 py-3 rounded-[16px] text-[13px] font-bold transition-colors border ${
                      section === sec 
                        ? "bg-[#eef2fc] text-[#1304ac] border-[#1304ac]" 
                        : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="block text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">Section</span>
                    {sec.split(" ")[1]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between bg-[#f8f9fc] rounded-[20px] p-2 pr-2 pl-4 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#eef2fc] text-[#1304ac] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">info</span>
              </div>
              <p className="text-[12px] font-medium text-gray-500">
                <span className="font-bold text-[#0b0f19]">42 students</span> identified in the selected criteria.<br/>Ready for generation.
              </p>
            </div>
            <button className="px-8 py-4 bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-[16px] text-[14px] font-bold transition-colors shadow-md shadow-[#4f46e5]/20 whitespace-nowrap">
              Generate Report Card
            </button>
          </div>
        </div>

        {/* Right Side Status */}
        <div className="flex flex-col gap-6">
          {/* Queue Status */}
          <div className="bg-white rounded-[24px] shadow-sm p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-[16px] font-bold text-[#1e1b4b] mb-1">Queue Status</h2>
                <p className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">REAL-TIME UPDATE</p>
              </div>
            </div>
            
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#1304ac]">Batch Processing</span>
              <span className="text-[13px] font-bold text-gray-500">85%</span>
            </div>
            <div className="h-2.5 bg-[#f4f7fe] rounded-full overflow-hidden mb-3">
              <div className="h-full bg-[#1304ac] rounded-full w-[85%]" />
            </div>
            <p className="text-[11px] font-medium text-gray-400 italic">357 of 420 reports generated successfully...</p>
            
            {/* Faint background icon */}
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-gray-50 pointer-events-none">hourglass_bottom</span>
          </div>

          {/* Recently Generated */}
          <div className="bg-white rounded-[24px] shadow-sm p-6 flex-1">
            <h3 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">RECENTLY GENERATED</h3>
            
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#dcfce7] flex items-center justify-center text-[#16a34a] shrink-0">
                  <span className="material-symbols-outlined text-[20px]">description</span>
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0b0f19]">Grade 10 - Sec B</p>
                  <p className="text-[11px] font-medium text-gray-400 mt-0.5">Generated 5m ago</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#eef2fc] flex items-center justify-center text-[#1304ac] shrink-0">
                  <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0b0f19]">Grade 12 - Finals</p>
                  <p className="text-[11px] font-medium text-gray-400 mt-0.5">Generated 3h ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Template Preview Section */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[18px] font-bold text-[#1e1b4b]">Template Preview</h2>
        <button className="text-[13px] font-bold text-[#1304ac] hover:underline flex items-center gap-1">
          Change Template <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
        {/* Template Preview Card */}
        <div className="bg-white border-2 border-[#eef2fc] rounded-[24px] p-8 flex flex-col items-center justify-center shadow-sm hover:border-[#1304ac]/20 transition-colors">
          <div className="w-[180px] h-[240px] border-2 border-gray-100 rounded-xl bg-white shadow-sm flex flex-col p-4 mb-6 relative">
             <div className="w-12 h-2 bg-[#f4f7fe] rounded-full mb-1" />
             <div className="w-20 h-2 bg-[#f4f7fe] rounded-full mb-6" />
             <div className="w-6 h-6 rounded-full bg-[#f4f7fe] absolute top-4 right-4" />
             
             <div className="w-full h-16 bg-[#f4f7fe]/50 rounded-lg mb-4" />
             
             <div className="w-full h-1.5 bg-[#f4f7fe] rounded-full mb-2" />
             <div className="w-3/4 h-1.5 bg-[#f4f7fe] rounded-full mb-2" />
             <div className="w-full h-1.5 bg-[#f4f7fe] rounded-full mb-2" />
          </div>
          
          <p className="text-[14px] font-bold text-[#0b0f19] mb-1">Classic Academic Ledger</p>
          <p className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">SELECTED DEFAULT</p>
        </div>

        {/* Printing Services Banner */}
        <div className="bg-white rounded-[24px] shadow-sm flex overflow-hidden relative group">
          <div className="flex-1 p-10 flex flex-col justify-center z-10 bg-white/95">
            <h2 className="text-[20px] font-bold text-[#1e1b4b] mb-3 max-w-[200px]">Professional Printing Services</h2>
            <p className="text-[13px] text-gray-500 font-medium leading-relaxed max-w-[260px] mb-8">
              Need high-quality embossed physical reports? We partner with verified local vendors for bulk printing and dispatch.
            </p>
            <button className="px-6 py-3.5 bg-[#eef2fc] text-[#1304ac] hover:bg-[#e4ebfa] rounded-full text-[13px] font-bold w-fit transition-colors">
              Order Physical Batch
            </button>
           
          </div>
          <div className="w-1/2 h-full">
<img className="w-full h-full object-cover grayscale opacity-20" data-alt="close-up of a high-end commercial printer producing official looking documents on heavy cream cardstock with subtle gold foil details" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaiZbtnHG_bgtNXMw2AVOgMJRopYvSrUri51vIZDebz19XpMWbqrXuD6QFUGnNsTj5MfI2l1fpg4hnW-oc8t2GvlWToHJplxiGXu4-rIKorBwIk8CiAKOlE2CyaUhXgnvK_T5Nbi__2ZAMrgVkKAHhqHfZn2HSa-JALeYDTQei6hNFUWB-Yu9x5H7l-L2SUjmqyWLw5FIwEpS9Et2DeJ1nfhngXgHtwKl3teQCwIhyNLlgkdJYX-KJTbrfI2xzawk9w-2AhYyQj_p8"/>
</div>
          <div className="w-[50%] absolute right-0 top-0 bottom-0 overflow-hidden">
             {/* Simulating the image of paper printing with a gradient and pattern */}
             <div className="absolute inset-0 bg-linear-to-br from-gray-100 to-gray-200 opacity-50" />
             <div className="absolute top-1/4 right-0 w-full h-[150%] bg-white shadow-2xl -rotate-12 transform origin-top-right border-l border-gray-100" />
             <div className="absolute top-[35%] right-0 w-full h-[150%] bg-white shadow-xl -rotate-12 transform origin-top-right border-l border-gray-100/50" />
             <div className="absolute top-[45%] right-0 w-full h-[150%] bg-white shadow-lg -rotate-12 transform origin-top-right" />
             
             {/* Lines on the paper */}
             <div className="absolute top-[50%] right-10 w-40 h-1 bg-gray-100 -rotate-12 transform" />
             <div className="absolute top-[55%] right-10 w-32 h-1 bg-gray-100 -rotate-12 transform" />
             <div className="absolute top-[60%] right-10 w-48 h-1 bg-gray-100 -rotate-12 transform" />
          </div>
          
          <div className="absolute right-10 top-1/2 -translate-y-1/2 w-16 h-16 bg-[#4f46e5] rounded-full shadow-xl shadow-[#4f46e5]/30 flex items-center justify-center text-white z-20 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[28px]">auto_awesome</span>
          </div>
        </div>
      </div>
    </div>
  );
}
