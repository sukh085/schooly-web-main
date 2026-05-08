import { 
  FilePlus, 
  UserPlus, 
  Users, 
  TrendingUp, 
  Calendar, 
  Filter, 
  ChevronDown, 
  SlidersHorizontal 
} from "lucide-react";

export function OnlineAdmission() {
  const applications = [
    {
      id: "#APP-2024-001",
      name: "Eleanor Vance",
      date: "Oct 25, 2023",
      status: "Pending",
    },
    {
      id: "#APP-2024-002",
      name: "Julian Thorne",
      date: "Oct 24, 2023",
      status: "Under Review",
    },
    {
      id: "#APP-2024-003",
      name: "Sarah Jenkins",
      date: "Oct 23, 2023",
      status: "Approved",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9F9FF] p-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-[32px] font-bold text-gray-900 mb-2 tracking-tight">
            Online Admission Management
          </h1>
          <p className="text-gray-500 font-medium text-[15px]">
            Review and manage incoming student admission applications.
          </p>
        </div>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-[#E6E6FF] text-[#3634B3] px-6 py-3 rounded-full font-bold hover:bg-indigo-100 transition-colors shadow-sm">
            <FilePlus className="w-5 h-5" strokeWidth={2.5} />
            Bulk Import
          </button>
          <button className="flex items-center gap-2 bg-[#3634B3] text-white px-6 py-3 rounded-full font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-colors">
            <UserPlus className="w-5 h-5" strokeWidth={2.5} />
            Enroll Student
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Card 1 */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex flex-col justify-between h-[170px]">
          <div className="flex justify-between items-start">
            <div className="w-14 h-14 rounded-2xl bg-[#E6E6FF] text-[#3634B3] flex items-center justify-center">
              <Users className="w-7 h-7" />
            </div>
            <span className="px-3 py-1 bg-[#D1FAE5] text-[#059669] rounded-full text-xs font-bold tracking-wide">+4.2%</span>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-bold mb-1">Total Applications</p>
            <h2 className="text-[36px] font-extrabold text-gray-900 leading-none">150</h2>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex flex-col justify-between h-[170px]">
          <div className="flex justify-between items-start">
            <div className="w-14 h-14 rounded-2xl bg-[#FFEDD5] text-[#F97316] flex items-center justify-center">
              <TrendingUp className="w-7 h-7" />
            </div>
            <span className="px-3 py-1 bg-[#EDE9FE] text-[#7C3AED] rounded-full text-xs font-bold tracking-wide">Top 5%</span>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-bold mb-1">Pending Review</p>
            <h2 className="text-[36px] font-extrabold text-gray-900 leading-none">45</h2>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex flex-col justify-between h-[170px]">
          <div className="flex justify-between items-start">
            <div className="w-14 h-14 rounded-2xl bg-[#D1FAE5] text-[#10B981] flex items-center justify-center">
              <Calendar className="w-7 h-7" />
            </div>
            <span className="px-3 py-1 bg-[#FEE2E2] text-[#DC2626] rounded-full text-xs font-bold tracking-wide">-1.2%</span>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-bold mb-1">Approved Today</p>
            <h2 className="text-[36px] font-extrabold text-gray-900 leading-none">12</h2>
          </div>
        </div>

      </div>

      {/* Filters Bar */}
      <div className="bg-[#F3F4F9] rounded-full p-2.5 flex flex-wrap gap-3 mb-10">
        <div className="relative flex-1 min-w-[250px]">
          <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Filter by name, ID or guardian..." 
            className="w-full bg-white rounded-full py-3.5 pl-14 pr-5 outline-none text-sm font-bold text-gray-600 placeholder-gray-400" 
          />
        </div>
        <div className="relative min-w-[150px]">
          <select className="w-full bg-white rounded-full py-3.5 pl-6 pr-10 appearance-none outline-none text-sm font-bold text-gray-600 h-full cursor-pointer">
            <option>All Classes</option>
          </select>
          <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>
        <div className="relative min-w-[150px]">
          <select className="w-full bg-white rounded-full py-3.5 pl-6 pr-10 appearance-none outline-none text-sm font-bold text-gray-600 h-full cursor-pointer">
            <option>All Sections</option>
          </select>
          <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>
        <button className="bg-white rounded-full w-[52px] h-[52px] flex items-center justify-center shrink-0 hover:bg-gray-50 transition-colors">
          <SlidersHorizontal className="text-gray-500 w-5 h-5" />
        </button>
      </div>

      {/* Table Section */}
      <div>
        <h2 className="text-[22px] font-bold text-gray-800 mb-6 px-1">Online Admission Applications</h2>
        
        <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden p-2 sm:p-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="text-[11px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                  <th className="pb-5 px-4 font-black">Application ID</th>
                  <th className="pb-5 px-4 font-black">Student Name</th>
                  <th className="pb-5 px-4 font-black">Applied Date</th>
                  <th className="pb-5 px-4 font-black">Status</th>
                  <th className="pb-5 px-4 text-right font-black">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {applications.map((app, index) => (
                  <tr key={index} className="border-b border-gray-50 last:border-none hover:bg-gray-50/50 transition-colors group">
                    <td className="py-6 px-4 font-bold text-gray-700">{app.id}</td>
                    <td className="py-6 px-4 font-semibold text-gray-900">{app.name}</td>
                    <td className="py-6 px-4 font-semibold text-gray-600">{app.date}</td>
                    <td className="py-6 px-4">
                      <span className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider ${
                        app.status === 'Pending' ? 'bg-[#FEF3C7] text-[#D97706]' :
                        app.status === 'Under Review' ? 'bg-[#EDE9FE] text-[#7C3AED]' :
                        'bg-[#D1FAE5] text-[#059669]'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex justify-end gap-3">
                        {app.status !== 'Approved' ? (
                          <>
                            <button className="bg-[#10B981] hover:bg-[#059669] text-white px-5 py-2 rounded-lg text-xs font-bold shadow-sm transition-colors">Approve</button>
                            <button className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-2 rounded-lg text-xs font-bold shadow-sm transition-colors">Reject</button>
                          </>
                        ) : (
                          <button className="bg-gray-200 hover:bg-gray-300 text-gray-600 px-6 py-2 rounded-lg text-xs font-bold transition-colors">View</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}