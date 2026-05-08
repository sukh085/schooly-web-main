import { Plus, LayoutGrid } from "lucide-react";

export function StudentHouses() {
  const houses = [
    {
      name: "Red House",
      students: 712,
      color: "bg-[#E53935]",
    },
    {
      name: "Blue House",
      students: 698,
      color: "bg-[#1E88E5]",
    },
    {
      name: "Green House",
      students: 725,
      color: "bg-[#43A047]",
    },
    {
      name: "Yellow House",
      students: 707,
      color: "bg-[#FFB300]",
    },
  ];

  return (
    <div className="min-h-[950px] bg-white p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">Student House Organization</h1>
          <p className="text-gray-500 text-lg font-medium">
            Manage student house assignments, view house details, and track student counts.
          </p>
        </div>

        <div className="flex gap-4">
          <button className="bg-[#3634B3] text-white px-8 py-4 rounded-full flex items-center gap-3 hover:bg-opacity-90 transition-all shadow-xl shadow-indigo-100">
            <div className="bg-white/20 p-2 rounded-lg">
              <Plus className="w-5 h-5" />
            </div>
            <span className="font-bold text-[14px] uppercase tracking-wider">Create New House</span>
          </button>
          
          <button className="bg-[#EFF3FE] text-[#3634B3] px-8 py-4 rounded-full flex items-center gap-3 hover:bg-[#E5ECFD] transition-all">
            <div className="bg-[#3634B3]/10 p-2 rounded-lg">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div className="flex flex-col items-center leading-tight">
              <span className="font-bold text-[12px] uppercase tracking-wider">Bulk House</span>
              <span className="font-bold text-[12px] uppercase tracking-wider">Assignment</span>
            </div>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {houses.map((house, index) => (
          <div key={index} className="bg-white rounded-[40px] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-gray-100 pb-12 flex flex-col items-center">
            {/* House Header with Clip-path */}
            <div 
              className={`${house.color} w-full h-[100px] relative flex items-center px-12 mb-10`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)'
              }}
            >
              <span className="text-white text-[26px] font-bold opacity-100 tracking-wide">{house.name}</span>
            </div>

            {/* Content */}
            <div className="text-center w-full px-12 flex flex-col items-center">
              <h2 className="text-[38px] font-extrabold text-gray-900 mb-2">{house.name}</h2>
              <p className="text-gray-400 font-bold mb-12 text-xl uppercase tracking-tight">
                Total Students: {house.students}
              </p>

              <button className="bg-[#3634B3] text-white w-full py-6 rounded-full font-bold text-xl hover:bg-opacity-90 transition-all shadow-lg shadow-indigo-100">
                View List
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
