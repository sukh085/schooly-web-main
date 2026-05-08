import { useState } from "react";

export function Grades() {
  const [gradeName, setGradeName] = useState("");
  const [targetClass, setTargetClass] = useState("Select Grade Level");
  const [pctFrom, setPctFrom] = useState("");
  const [pctTo, setPctTo] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-8 font-sans">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-[#0b0f19] mb-1">Grade Scale Management</h1>
        <p className="text-[13px] font-medium text-gray-400">
          Configure and manage academic performance thresholds for the current term.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Left Column: Create New Grade Form */}
        <div className="bg-white rounded-[24px] shadow-sm p-6 flex flex-col self-start">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#5c4ce1] flex items-center justify-center text-white shrink-0 shadow-sm shadow-[#5c4ce1]/30">
              <span className="material-symbols-outlined text-[18px]">add</span>
            </div>
            <h2 className="text-[16px] font-bold text-[#0b0f19]">Create New Grade</h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">Grade Name</label>
              <input
                value={gradeName}
                onChange={(e) => setGradeName(e.target.value)}
                placeholder="e.g. Distinction"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-[16px] text-[13px] font-bold text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5c4ce1]/50 transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">Target Class</label>
              <div className="relative">
                <select
                  value={targetClass}
                  onChange={(e) => setTargetClass(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-[16px] pl-4 pr-10 py-3 text-[13px] font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#5c4ce1]/50 cursor-pointer transition-colors"
                >
                  <option disabled>Select Grade Level</option>
                  <option>Senior High</option>
                  <option>Junior High</option>
                  <option>Primary</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[20px]">expand_more</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">% From</label>
                <input
                  value={pctFrom}
                  onChange={(e) => setPctFrom(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-[16px] text-[13px] font-bold text-gray-700 placeholder-gray-400 text-center focus:outline-none focus:ring-2 focus:ring-[#5c4ce1]/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">% To</label>
                <input
                  value={pctTo}
                  onChange={(e) => setPctTo(e.target.value)}
                  placeholder="100"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-[16px] text-[13px] font-bold text-gray-700 placeholder-gray-400 text-center focus:outline-none focus:ring-2 focus:ring-[#5c4ce1]/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Define the academic standard..."
                rows={3}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-[16px] text-[13px] font-medium text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5c4ce1]/50 transition-colors resize-none"
              />
            </div>

            <button className="w-full py-3.5 bg-[#4c3fcc] hover:bg-[#3d32a3] text-white rounded-full text-[13px] font-bold transition-colors shadow-md shadow-[#4c3fcc]/20 mt-2">
              Add Grade Definition
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6 flex flex-col">
          {/* Top Stats Cards */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-[24px] shadow-sm p-6">
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Total Definitions</p>
              <p className="text-[36px] font-bold text-[#5c4ce1] leading-none mb-3">08</p>
              <p className="text-[11px] font-bold text-[#10b981] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                +2 from last term
              </p>
            </div>
            
            <div className="bg-white rounded-[24px] shadow-sm p-6">
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Pass Threshold</p>
              <p className="text-[36px] font-bold text-[#0b0f19] leading-none mb-3">45%</p>
              <p className="text-[11px] font-bold text-gray-400 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                Institutional Fixed
              </p>
            </div>
            
            <div className="bg-white rounded-[24px] shadow-sm p-6">
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2">Avg. Performance</p>
              <p className="text-[36px] font-bold text-[#5c4ce1] leading-none mb-3">B+</p>
              <p className="text-[11px] font-bold text-[#5c4ce1] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">scatter_plot</span>
                Calculated Live
              </p>
            </div>
          </div>

          {/* Active Grade List Table */}
          <div className="bg-white rounded-[24px] shadow-sm flex-1 flex flex-col">
            <div className="px-6 py-5 flex items-center justify-between border-b border-gray-100">
              <h2 className="text-[16px] font-bold text-[#0b0f19]">Active Grade List</h2>
              <button className="flex items-center gap-1 text-[12px] font-bold text-[#5c4ce1] hover:text-[#4c3fcc] transition-colors">
                <span className="material-symbols-outlined text-[16px]">filter_list</span>
                Sort by Percentage
              </button>
            </div>

            <div className="grid grid-cols-[2fr_1fr_2fr_1fr] px-6 py-3 border-b border-gray-100 text-[10px] font-bold tracking-widest text-gray-400 uppercase">
              <div>Grade</div>
              <div>Class</div>
              <div>Range (%)</div>
              <div className="text-right">Status</div>
            </div>

            <div className="flex-1 divide-y divide-gray-50/50">
              {/* Row 1 */}
              <div className="grid grid-cols-[2fr_1fr_2fr_1fr] px-6 py-5 items-center hover:bg-gray-50/50 transition-colors">
                <div>
                  <p className="text-[14px] font-bold text-[#0b0f19]">Distinction (A+)</p>
                  <p className="text-[11px] text-gray-400 font-medium leading-tight max-w-[140px] mt-1">Exemplary academic achievement</p>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#0b0f19] leading-tight">Senior<br />High</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[13px] font-bold text-[#0b0f19] w-14">90 - 100</span>
                  <div className="h-2 flex-1 max-w-[80px] bg-[#eef2fc] rounded-full overflow-hidden">
                    <div className="h-full bg-[#5c4ce1] w-full rounded-full" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <span className="px-3 py-1.5 bg-[#dcfce7] text-[#16a34a] rounded-full text-[10px] font-bold tracking-wider uppercase">Active</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-[2fr_1fr_2fr_1fr] px-6 py-5 items-center hover:bg-gray-50/50 transition-colors">
                <div>
                  <p className="text-[14px] font-bold text-[#0b0f19]">Credit (B)</p>
                  <p className="text-[11px] text-gray-400 font-medium leading-tight max-w-[140px] mt-1">Above institutional average</p>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#0b0f19] leading-tight">Senior<br />High</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[13px] font-bold text-[#0b0f19] w-14">75 - 89</span>
                  <div className="h-2 flex-1 max-w-[80px] bg-[#eef2fc] rounded-full overflow-hidden">
                    <div className="h-full bg-[#5c4ce1] w-[75%] rounded-full" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <span className="px-3 py-1.5 bg-[#dcfce7] text-[#16a34a] rounded-full text-[10px] font-bold tracking-wider uppercase">Active</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-[2fr_1fr_2fr_1fr] px-6 py-5 items-center hover:bg-gray-50/50 transition-colors">
                <div>
                  <p className="text-[14px] font-bold text-[#0b0f19]">Pass (C)</p>
                  <p className="text-[11px] text-gray-400 font-medium leading-tight max-w-[140px] mt-1">Meets core requirements</p>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#0b0f19] leading-tight">Junior<br />High</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[13px] font-bold text-[#0b0f19] w-14">50 - 74</span>
                  <div className="h-2 flex-1 max-w-[80px] bg-[#eef2fc] rounded-full overflow-hidden">
                    <div className="h-full bg-[#a5b4fc] w-[50%] rounded-full" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <span className="px-3 py-1.5 bg-[#dcfce7] text-[#16a34a] rounded-full text-[10px] font-bold tracking-wider uppercase">Active</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-gray-400">Showing 3 of 8 grade definitions</span>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors">
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          {/* Automated Report Sync Bottom Banner */}
          <div className="bg-[#5c4ce1] rounded-[24px] p-6 flex items-center justify-between shadow-lg shadow-[#5c4ce1]/20">
            <div>
              <h3 className="text-[16px] font-bold text-white mb-1">Automated Report Sync</h3>
              <p className="text-[13px] text-white/80 font-medium max-w-xl leading-relaxed">
                Grade changes updated here will automatically reflect on all student report cards and internal division analytics.
              </p>
            </div>
            <button className="px-6 py-3 bg-white text-[#5c4ce1] rounded-full text-[13px] font-bold shadow-sm hover:bg-gray-50 transition-colors shrink-0">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
