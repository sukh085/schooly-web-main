import {
  HeartHandshake, Gavel, Calendar, Users, Bus,
  Filter, Download, ChevronLeft, ChevronRight, Plus
} from 'lucide-react';

const INCOME_HEADS = [
  {
    id: 1,
    name: "Donation",
    description: "Voluntary contributions from alumni and local s...",
    icon: HeartHandshake,
    colorClass: "text-indigo-600 bg-indigo-50"
  },
  {
    id: 2,
    name: "Fine",
    description: "Late fee payments and library violation penalti...",
    icon: Gavel,
    colorClass: "text-orange-500 bg-orange-50"
  },
  {
    id: 3,
    name: "Event",
    description: "Proceeds from tickets and stalls at school festi...",
    icon: Calendar,
    colorClass: "text-emerald-500 bg-emerald-50"
  },
  {
    id: 4,
    name: "Admission Fee",
    description: "One-time registration fees for new enrollments.",
    icon: Users,
    colorClass: "text-blue-500 bg-blue-50"
  },
  {
    id: 5,
    name: "Transport",
    description: "Monthly collection for school bus services.",
    icon: Bus,
    colorClass: "text-purple-600 bg-purple-50"
  }
];

const IncomeHead = () => {
  return (
    <div className="p-6 md:p-8 max-w-[1300px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Add Income Head */}
      <div className="lg:col-span-4">
        <div className="bg-white rounded-[32px] p-8 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] border border-gray-50 sticky top-8">
          <h2 className="text-[20px] font-bold text-[#4f46e5] mb-2 tracking-tight">Add Income Head</h2>
          <p className="text-[13px] text-gray-500 mb-8 leading-relaxed">Define a new category for financial tracking.</p>

          <div className="flex flex-col mb-7">
            <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-3 px-1">Income Head Name</label>
            <input 
              type="text" 
              placeholder="e.g. Annual Donation" 
              className="w-full border border-gray-100 rounded-full px-5 py-3.5 text-[13px] text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-50 transition-all shadow-[0_2px_10px_-3px_rgba(0,0,0,0.02)]"
            />
          </div>

          <div className="flex flex-col mb-8">
            <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-3 px-1">Description</label>
            <textarea 
              placeholder="Brief details about this income source..." 
              className="w-full border border-gray-100 rounded-[24px] px-5 py-5 text-[13px] text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-50 transition-all shadow-[0_2px_10px_-3px_rgba(0,0,0,0.02)] min-h-[140px] resize-none"
            ></textarea>
          </div>

          <button className="w-full bg-[#eef2ff] hover:bg-indigo-100 text-[#4f46e5] font-bold text-[14px] rounded-full py-3.5 flex items-center justify-center gap-2 transition-colors">
            <Plus className="w-4 h-4" strokeWidth={3} />
            Save Category
          </button>
        </div>
      </div>

      {/* Right Column: List */}
      <div className="lg:col-span-8">
        <div className="bg-white rounded-[32px] p-8 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] border border-gray-50 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-[20px] font-bold text-[#1e1e2d] mb-1 tracking-tight">Income Head List</h2>
              <p className="text-[13px] text-gray-400">Showing 1-5 of 12 registered heads</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-[42px] h-[42px] rounded-full border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#4f46e5] transition-colors shadow-sm">
                <Filter className="w-4 h-4" strokeWidth={2.5} />
              </button>
              <button className="w-[42px] h-[42px] rounded-full border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#4f46e5] transition-colors shadow-sm">
                <Download className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-12 gap-6 pb-4 border-b border-gray-50">
              <div className="col-span-4 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Income Head</div>
              <div className="col-span-8 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Description</div>
            </div>
            
            <div className="flex flex-col mt-2">
              {INCOME_HEADS.map((head) => (
                <div key={head.id} className="grid grid-cols-12 gap-6 py-6 items-center border-b border-gray-50 last:border-0 group hover:bg-[#fcfdff] transition-colors rounded-2xl -mx-4 px-4">
                  <div className="col-span-4 flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center ${head.colorClass}`}>
                      <head.icon className="w-4 h-4" strokeWidth={2.5} />
                    </div>
                    <span className="text-[14px] font-bold text-[#1e1e2d]">{head.name}</span>
                  </div>
                  <div className="col-span-8">
                    <p className="text-[13px] text-gray-500 leading-relaxed pr-4">{head.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-3 mt-10">
            <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-600 transition-colors">
              <ChevronLeft className="w-4 h-4" strokeWidth={2.5} />
            </button>
            <button className="w-[34px] h-[34px] rounded-full flex items-center justify-center bg-[#1c0099] text-white font-bold text-[13px] shadow-md shadow-indigo-900/20">
              1
            </button>
            <button className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-50 font-bold text-[13px] transition-colors">
              2
            </button>
            <button className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-50 font-bold text-[13px] transition-colors">
              3
            </button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-600 transition-colors">
              <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IncomeHead;