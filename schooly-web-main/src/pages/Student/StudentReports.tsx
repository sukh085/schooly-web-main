import { 
  Calendar, 
  Wallet, 
  BarChart3, 
  ChevronDown, 
  Filter, 
  GraduationCap
} from "lucide-react";

export function StudentReports() {
  const reports = [
    {
      title: "Academic Report Card",
      description: "Detailed subject-wise grades and remarks.",
      icon: <GraduationCap className="w-6 h-6 text-[#6366F1]" />,
      iconBg: "bg-[#EEF2FF]",
      extra: ["Student App", "Parent Mobile"],
    },
    {
      title: "Attendance Report",
      description: "Monthly and yearly attendance summary.",
      icon: <Calendar className="w-6 h-6 text-[#10B981]" />,
      iconBg: "bg-[#ECFDF5]",
    },
    {
      title: "Fee Report",
      description: "Tuition, fees, and payment history.",
      icon: <Wallet className="w-6 h-6 text-[#F59E0B]" />,
      iconBg: "bg-[#FFFBEB]",
    },
    {
      title: "Performance Analysis",
      description: "Comprehensive progress and trend analysis.",
      icon: <BarChart3 className="w-6 h-6 text-[#3B82F6]" />,
      iconBg: "bg-[#EFF6FF]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9F9FF] p-8 font-sans">
      
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-[32px] font-bold text-gray-900 mb-2 tracking-tight">
          Student Reports and Analytics
        </h1>
        <p className="text-gray-500 font-medium text-[15px]">
          View, analyze, and share academic, attendance, fee, and performance reports.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#F3F4F9] rounded-full p-2.5 flex items-center gap-3 mb-12 shadow-sm">
        <div className="flex-1 flex gap-3">
          <div className="relative flex-1">
            <Filter className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select className="w-full bg-white rounded-full py-3.5 pl-12 pr-10 appearance-none outline-none text-sm font-bold text-gray-600 cursor-pointer shadow-sm">
              <option>Filter by Class & Section</option>
            </select>
            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>

          <div className="relative flex-1">
            <select className="w-full bg-white rounded-full py-3.5 pl-8 pr-10 appearance-none outline-none text-sm font-bold text-gray-600 cursor-pointer shadow-sm">
              <option>Select Report Type</option>
            </select>
            <ChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>

          <div className="relative flex-1">
            <select className="w-full bg-white rounded-full py-3.5 pl-8 pr-10 appearance-none outline-none text-sm font-bold text-gray-600 cursor-pointer shadow-sm">
              <option>Date Range</option>
            </select>
            <ChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <button className="bg-[#3634B3] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-colors">
          Apply Filters
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reports.map((report, index) => (
          <div
            key={index}
            className="bg-white p-10 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-gray-50 flex flex-col group hover:shadow-md transition-shadow"
          >
            {/* Icon */}
            <div className={`w-16 h-16 ${report.iconBg} rounded-2xl flex items-center justify-center mb-8`}>
              {report.icon}
            </div>

            {/* Title */}
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
              {report.title}
            </h2>

            {/* Description */}
            <p className="text-gray-500 font-bold text-[15px] mb-10 leading-relaxed">
              {report.description}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button className="bg-[#3634B3] text-white px-7 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-md hover:bg-indigo-700 transition-colors">
                Share
                <ChevronDown className="w-4 h-4" />
              </button>

              {report.extra && (
                <div className="bg-[#F0F4FF] rounded-full p-1 flex items-center gap-1">
                  {report.extra.map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 px-4 py-2 hover:bg-white rounded-full transition-colors cursor-pointer group/item">
                      <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest group-hover/item:text-[#3634B3]">{item}</span>
                      <ChevronDown className="w-3 h-3 text-gray-400 group-hover/item:text-[#3634B3]" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
