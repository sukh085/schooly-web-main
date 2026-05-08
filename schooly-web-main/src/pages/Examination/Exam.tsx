import React from "react";

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <div className={`bg-white rounded-[24px] shadow-sm p-6 ${className}`}>
    {children}
  </div>
);

const Badge: React.FC<{ label: string; color?: string }> = ({
  label,
  color = "bg-[#eef2ff] text-[#4f46e5]",
}) => (
  <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold ${color}`}>
    {label}
  </span>
);

const Input: React.FC<{
  placeholder?: string;
  className?: string;
  defaultValue?: string;
}> = ({ placeholder, className, defaultValue }) => (
  <input
    placeholder={placeholder}
    defaultValue={defaultValue}
    className={`w-full px-4 py-3 rounded-[16px] bg-[#f4f7fe] text-gray-700 text-[13px] outline-none focus:ring-2 focus:ring-[#1304ac] transition-all border-none ${className}`}
  />
);

const StatCard: React.FC<{
  title: string;
  value: string;
  note?: React.ReactNode;
  valueColor?: string;
}> = ({ title, value, note, valueColor = "text-[#1304ac]" }) => (
  <Card className="py-6 px-6 flex flex-col justify-center">
    <p className="text-[11px] text-gray-500 font-bold tracking-wider mb-2 uppercase">{title}</p>
    <h2 className={`text-[36px] font-bold leading-none mb-3 ${valueColor}`}>{value}</h2>
    {note && <div className="text-[11px] font-bold flex items-center">{note}</div>}
  </Card>
);

const ConfigureExamPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fc] p-8 font-sans text-gray-800">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-[#0b0f19] mb-2 tracking-tight">Configure New Examination</h1>
        <p className="text-[14px] text-gray-500 font-medium">
          Define examination parameters, grouping, and evaluation rules for the current academic session.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-6">
        {/* LEFT FORM */}
        <Card className="flex flex-col h-full">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-[#1304ac] text-[26px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>edit_calendar</span>
            <h2 className="text-[18px] font-bold text-[#1304ac]">Setup Form</h2>
          </div>

          <div className="space-y-6 flex-1">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 font-bold uppercase text-[11px] tracking-wider mb-2">Order</p>
                <Input defaultValue="1" className="font-medium text-gray-900" />
              </div>
              <div>
                <p className="text-gray-500 font-bold uppercase text-[11px] tracking-wider mb-2">Term</p>
                <Input defaultValue="Term 1 (Autumn)" className="font-medium text-gray-900" />
              </div>
            </div>

            <div>
              <p className="text-gray-500 font-bold uppercase text-[11px] tracking-wider mb-2">Exam Name</p>
              <Input placeholder="e.g. Mid-Term Evaluation" />
            </div>

            <div>
              <p className="text-gray-500 font-bold uppercase text-[11px] tracking-wider mb-2">Group Name</p>
              <Input placeholder="e.g. Science & Math Block" />
            </div>

            <div className="grid grid-cols-2 gap-4 items-end">
              <div>
                <p className="text-gray-500 font-bold uppercase text-[11px] tracking-wider mb-2">Best Of</p>
                <div className="relative">
                  <Input defaultValue="2" className="pr-12 font-medium text-gray-900" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-gray-500 font-bold">Tests</span>
                </div>
              </div>
              <div>
                <label className="w-full h-[45px] bg-[#f4f7fe] rounded-[16px] px-4 py-2 flex items-center justify-center gap-3 hover:bg-[#eef2fc] transition-colors cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="checkbox" className="peer appearance-none w-[18px] h-[18px] border-2 border-gray-400/50 rounded-full cursor-pointer checked:bg-[#1304ac] checked:border-[#1304ac] transition-all" />
                    <svg className="absolute w-[10px] h-[10px] text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-[13px] font-bold text-gray-600 leading-tight text-left">Weightage<br/>Active</span>
                </label>
              </div>
            </div>

            <div>
              <p className="text-gray-500 font-bold uppercase text-[11px] tracking-wider mb-2">Internal Note</p>
              <textarea
                placeholder="Additional instructions for faculty..."
                className="w-full p-4 rounded-[16px] bg-[#f4f7fe] text-gray-700 text-[13px] font-medium outline-none focus:ring-2 focus:ring-[#1304ac] transition-all border-none resize-none"
                rows={4}
              />
            </div>
          </div>

          <div className="flex gap-4 mt-8 pt-2">
            <button className="flex-1 bg-[#1304ac] text-white py-3.5 rounded-full text-[14px] font-bold hover:bg-[#0f038c] transition-colors shadow-md shadow-[#1304ac]/20">
              Create Configuration
            </button>
            <button className="px-8 py-3.5 bg-white border border-gray-200 text-gray-600 rounded-full text-[14px] font-bold hover:bg-gray-50 transition-colors">
              Reset
            </button>
          </div>
        </Card>

        {/* RIGHT SECTION */}
        <div className="space-y-6 flex flex-col h-full">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard 
              title="ACTIVE EXAMS" 
              value="08" 
              note={<span className="text-[#10b981] flex items-center gap-1"><span className="material-symbols-outlined text-[14px] font-bold" style={{ fontVariationSettings: "'wght' 600" }}>trending_up</span> +2 this term</span>} 
            />
            <StatCard 
              title="AVG WEIGHTAGE" 
              value="25%" 
              valueColor="text-[#0b0f19]"
              note={<span className="text-gray-400 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">info</span> Calculated mean</span>} 
            />
            <StatCard
              title="PENDING SETUP"
              value="03"
              valueColor="text-[#ef4444]"
              note={<span className="text-[#ef4444] flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">warning</span> Due in 4 days</span>}
            />
          </div>

          {/* Table */}
          <Card className="flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[18px] font-bold text-[#0b0f19]">Existing Configurations</h2>
              <button className="flex items-center gap-1.5 text-[13px] font-bold text-[#1304ac] hover:text-[#0f038c] transition-colors">
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'wght' 300" }}>download</span>
                Export CSV
              </button>
            </div>

            <div className="overflow-x-auto flex-1 pb-4 [&::-webkit-scrollbar]:h-2.5 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-thumb]:rounded-full">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="text-left bg-white">
                  <tr>
                    <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider w-[12%]">Order</th>
                    <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider w-[15%]">Term</th>
                    <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider w-[35%]">Exam Details</th>
                    <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider w-[25%]">Group</th>
                    <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider w-[13%] text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-50/50">
                  <tr className="group hover:bg-[#f8f9fc]/50 transition-colors">
                    <td className="py-4 align-top">
                      <span className="text-[16px] font-bold text-[#0b0f19]">01</span>
                    </td>
                    <td className="py-4 align-top">
                      <span className="text-gray-500 font-medium text-[13px]">Term 1</span>
                    </td>
                    <td className="py-4 align-top">
                      <p className="text-[14px] font-bold text-[#0b0f19] mb-1">Unit Test I</p>
                      <p className="text-[12px] font-medium text-gray-400">
                        Best of 1 - 20%<br/>Weight
                      </p>
                    </td>
                    <td className="py-4 align-top">
                      <div className="pt-0.5">
                        <Badge label="Scholastic" />
                      </div>
                    </td>
                    <td className="py-4 align-top text-right">
                      <button className="text-gray-400 hover:text-[#1304ac] transition-colors">
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>edit</span>
                      </button>
                    </td>
                  </tr>

                  <tr className="group hover:bg-[#f8f9fc]/50 transition-colors">
                    <td className="py-4 align-top">
                      <span className="text-[16px] font-bold text-[#0b0f19]">02</span>
                    </td>
                    <td className="py-4 align-top">
                      <span className="text-gray-500 font-medium text-[13px]">Term 1</span>
                    </td>
                    <td className="py-4 align-top">
                      <p className="text-[14px] font-bold text-[#0b0f19] mb-1">Mid-<br/>Sessionals</p>
                      <p className="text-[12px] font-medium text-gray-400">
                        Standard - 40%<br/>Weight
                      </p>
                    </td>
                    <td className="py-4 align-top">
                      <div className="flex flex-col gap-1.5 items-start pt-0.5">
                        <Badge label="Core" />
                        <Badge label="Science" />
                      </div>
                    </td>
                    <td className="py-4 align-top text-right">
                      <button className="text-gray-400 hover:text-[#1304ac] transition-colors">
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>edit</span>
                      </button>
                    </td>
                  </tr>

                  <tr className="group hover:bg-[#f8f9fc]/50 transition-colors">
                    <td className="py-4 align-top">
                      <span className="text-[16px] font-bold text-[#0b0f19]">03</span>
                    </td>
                    <td className="py-4 align-top">
                      <span className="text-gray-500 font-medium text-[13px]">Term 2</span>
                    </td>
                    <td className="py-4 align-top">
                      <p className="text-[14px] font-bold text-[#0b0f19] mb-1">Final<br/>Practical</p>
                      <p className="text-[12px] font-medium text-gray-400">Performance<br/>Based</p>
                    </td>
                    <td className="py-4 align-top">
                      <div className="pt-0.5">
                        <Badge label="Laboratories" />
                      </div>
                    </td>
                    <td className="py-4 align-top text-right">
                      <button className="text-gray-400 hover:text-[#1304ac] transition-colors">
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>edit</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-center mt-4 pt-5 border-t border-gray-50">
              <button className="text-[#1304ac] text-[13px] font-bold hover:underline transition-all">
                View All Configurations
              </button>
            </div>
          </Card>

          {/* Bulk Import */}
          <div className="bg-[#302c70] text-white rounded-[24px] p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-xl shadow-[#302c70]/10">
            <div>
              <h3 className="text-[20px] font-bold mb-1.5">Bulk Import Tool</h3>
              <p className="text-[14px] text-indigo-100 font-medium max-w-sm">
                Planning many exams? Use our Excel template to import all configurations at once.
              </p>
            </div>
            <button className="bg-white text-[#302c70] px-8 py-3.5 rounded-full text-[14px] font-bold hover:bg-gray-50 transition-colors shadow-sm shrink-0">
              Download Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigureExamPage;