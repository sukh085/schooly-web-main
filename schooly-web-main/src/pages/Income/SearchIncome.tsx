
import { 
  Upload, Plus, ChevronDown, Calendar, FilterX, Eye, Edit2, Trash2, 
  CreditCard, Building, Banknote, TrendingUp,
  ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const MOCK_DATA = [
  {
    id: 1,
    date: "Oct 28, 2023",
    head: "TUITION FEE",
    headColor: "text-[#3b82f6] bg-[#eff6ff]", // blue
    fromInitials: "JD",
    fromName: "James Davenport",
    fromDesc: "(Gr. 10)",
    amount: "$4,250.00",
    mode: "Online",
    modeIcon: CreditCard,
    invoice: "#INV-88291"
  },
  {
    id: 2,
    date: "Oct 27, 2023",
    head: "EVENT SPONSOR",
    headColor: "text-[#6366f1] bg-[#eef2ff]", // indigo
    fromInitials: "TC",
    fromName: "TechCorp Industries",
    fromDesc: "",
    amount: "$12,500.00",
    mode: "Transfer",
    modeIcon: Building,
    invoice: "#INV-88292"
  },
  {
    id: 3,
    date: "Oct 27, 2023",
    head: "LIBRARY FUND",
    headColor: "text-[#10b981] bg-[#ecfdf5]", // emerald
    fromInitials: "SM",
    fromName: "Sarah Miller",
    fromDesc: "",
    amount: "$450.00",
    mode: "Cash",
    modeIcon: Banknote,
    invoice: "#INV-88293"
  },
  {
    id: 4,
    date: "Oct 25, 2023",
    head: "TRANSPORT",
    headColor: "text-[#f59e0b] bg-[#fffbeb]", // orange
    fromInitials: "WL",
    fromName: "William Lawrence",
    fromDesc: "",
    amount: "$1,200.00",
    mode: "Online",
    modeIcon: CreditCard,
    invoice: "#INV-88294"
  }
];

export default function SearchIncome() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8 max-w-[1400px] mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-[28px] font-bold text-[#1e1e2d] mb-1">Search Income</h1>
          <p className="text-gray-500 text-sm font-medium">Review and manage institutional financial inflows</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-gray-100 text-[#4f46e5] hover:bg-gray-50 px-5 py-2.5 rounded-full flex items-center gap-2 text-[13px] font-bold shadow-sm transition-colors">
            <Upload className="w-4 h-4" />
            Export Data
          </button>
          <button 
            onClick={() => navigate("/income/add")}
            className="bg-[#1f169f] hover:bg-[#160d7d] text-white px-5 py-2.5 rounded-full flex items-center gap-2 text-[13px] font-bold shadow-md shadow-indigo-900/20 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Entry
          </button>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {/* Card 1 */}
        <div className="bg-white rounded-[24px] p-7 relative overflow-hidden shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] border-l-[6px] border-[#312e81]">
          <div className="relative z-10">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Current Period Inflows</h3>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-[38px] font-black text-[#1e1e2d] tracking-tight leading-none">$452,890</span>
              <span className="flex items-center text-[13px] font-bold text-emerald-500 mb-1">
                <TrendingUp className="w-3.5 h-3.5 mr-1" /> 12.5%
              </span>
            </div>
            <p className="text-[13px] text-gray-500 font-medium">Total Income collected from all heads</p>
          </div>
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-gray-50 opacity-60 pointer-events-none">
             <div className="w-36 h-36 border-18 border-[#f4f7ff] rounded-[32px] transform rotate-12"></div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-[24px] p-7 relative overflow-hidden shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] border-l-[6px] border-[#93c5fd]">
          <div className="relative z-10 h-full flex flex-col justify-center">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Cash vs Online Split</h3>
            <div className="flex items-center gap-16 mb-2">
              {/* Left Side */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#4f46e5]"></div>
                  <span className="text-[26px] font-black text-[#1e1e2d] leading-none tracking-tight">$312.4k</span>
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4.5">Online Payments</span>
              </div>
              {/* Right Side */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-2 h-2 rounded-full bg-[#93c5fd]"></div>
                  <span className="text-[26px] font-black text-[#1e1e2d] leading-none tracking-tight">$140.4k</span>
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4.5">Cash Deposits</span>
              </div>
            </div>
          </div>
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-gray-50 opacity-60 pointer-events-none">
             <div className="w-36 h-36 border-18 border-[#f4f7ff] rounded-[32px] transform -rotate-12"></div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-[28px] p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] mt-6 flex flex-wrap lg:flex-nowrap items-end gap-4">
        <div className="flex flex-col flex-1 min-w-[160px]">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Income Head</label>
          <div className="relative">
            <select className="w-full bg-[#f4f7ff] text-gray-800 text-[13px] font-bold rounded-full px-5 py-3 outline-none appearance-none cursor-pointer">
              <option>All Heads</option>
              <option>Tuition Fee</option>
              <option>Event Sponsor</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col flex-1 min-w-[160px]">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Account Type</label>
          <div className="relative">
            <select className="w-full bg-[#f4f7ff] text-gray-800 text-[13px] font-bold rounded-full px-5 py-3 outline-none appearance-none cursor-pointer">
              <option>Any Account</option>
              <option>Operational</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col flex-1 min-w-[290px]">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Date Range</label>
          <div className="flex items-center bg-[#f4f7ff] rounded-full pl-5 pr-10 relative">
            <input 
              type="date" 
              className="w-full bg-transparent text-gray-800 text-[13px] font-bold py-3 outline-none cursor-pointer relative z-10 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer" 
            />
            <span className="text-gray-400 font-bold mx-1 z-10">-</span>
            <input 
              type="date" 
              className="w-full bg-transparent text-gray-800 text-[13px] font-bold py-3 outline-none cursor-pointer relative z-10 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer" 
            />
            <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none z-0" />
          </div>
        </div>

        <div className="flex flex-col flex-1 min-w-[160px]">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Payment Mode</label>
          <div className="relative">
            <select className="w-full bg-[#f4f7ff] text-gray-800 text-[13px] font-bold rounded-full px-5 py-3 outline-none appearance-none cursor-pointer">
              <option>All Modes</option>
              <option>Online</option>
              <option>Cash</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        <button className="bg-[#eef2ff] hover:bg-indigo-100 text-[#4f46e5] text-[13px] font-bold rounded-full px-7 py-3 transition-colors whitespace-nowrap mb-px">
          Apply Filter
        </button>
        
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-2 mb-[3px]">
          <FilterX className="w-5 h-5" />
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[28px] shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] mt-6 overflow-hidden border border-gray-50">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-[#f8faff] border-b border-gray-100">
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Date</th>
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Income Head</th>
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Income From</th>
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Payment Mode</th>
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Invoice</th>
                <th className="px-6 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_DATA.map((row) => (
                <tr key={row.id} className="border-b border-gray-50 last:border-0 hover:bg-[#fcfdff] transition-colors">
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="font-bold text-[13px] text-gray-800">{row.date}</span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className={`px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide rounded-full ${row.headColor}`}>
                      {row.head}
                    </span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap flex items-center gap-3">
                    <div className="w-[34px] h-[34px] rounded-full bg-[#f4f7ff] flex items-center justify-center text-[11px] font-bold text-gray-500">
                      {row.fromInitials}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[13px] font-bold text-gray-800 leading-tight">{row.fromName}</span>
                      {row.fromDesc && <span className="text-[11px] text-gray-400 font-medium mt-0.5">{row.fromDesc}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-[13px] font-bold text-gray-900">{row.amount}</span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <row.modeIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-[13px] text-gray-600 font-semibold">{row.mode}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-[13px] text-gray-400 font-medium">{row.invoice}</span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-4 text-gray-300">
                      <button className="hover:text-indigo-600 transition-colors"><Eye className="w-[18px] h-[18px]" /></button>
                      <button className="hover:text-indigo-600 transition-colors"><Edit2 className="w-[18px] h-[18px]" /></button>
                      <button className="hover:text-red-500 transition-colors"><Trash2 className="w-[18px] h-[18px]" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {/* Page Totals Row */}
              <tr className="bg-[#f8faff] border-t border-indigo-50">
                <td colSpan={3} className="px-6 py-5 whitespace-nowrap">
                  <span className="text-[13px] font-bold text-indigo-700">Page Totals</span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className="text-[13px] font-bold text-indigo-700">$18,400.00</span>
                </td>
                <td colSpan={3} className="px-6 py-5 whitespace-nowrap text-right">
                  <span className="text-[11px] font-semibold text-gray-400 italic">Showing 4 of 1,240</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between bg-white border-t border-gray-50">
          <div className="flex items-center gap-3">
            <span className="text-[12px] text-gray-500 font-medium">Rows per page:</span>
            <div className="relative">
              <select className="bg-transparent text-[13px] font-bold text-gray-800 appearance-none outline-none pr-4 cursor-pointer">
                <option>10</option>
                <option>20</option>
                <option>50</option>
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[12px] text-gray-500 font-medium">Page 1 of 124</span>
            <div className="flex items-center gap-1 text-gray-400">
              <button className="p-1 hover:text-[#4f46e5] hover:bg-[#eef2ff] rounded transition-all"><ChevronsLeft className="w-4 h-4" /></button>
              <button className="p-1 hover:text-[#4f46e5] hover:bg-[#eef2ff] rounded transition-all"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-1 hover:text-[#4f46e5] hover:bg-[#eef2ff] rounded transition-all"><ChevronRight className="w-4 h-4" /></button>
              <button className="p-1 hover:text-[#4f46e5] hover:bg-[#eef2ff] rounded transition-all"><ChevronsRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}