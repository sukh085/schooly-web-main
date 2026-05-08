import { Search, Filter, Unlink, Plus } from "lucide-react";

export function LinkSiblings() {
  const siblings = [
    {
      name: "Julian Thorne",
      relation: "Brother",
      class: "Grade 11",
      section: "Section B (Arts)",
      avatar: "https://i.pravatar.cc/150?u=julian"
    },
    {
      name: "Sarah Jenkins",
      relation: "Sister",
      class: "Grade 10",
      section: "Section A (General)",
      avatar: "https://i.pravatar.cc/150?u=sarah"
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9F9FF] p-8 font-sans">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-[32px] font-bold text-gray-900 mb-2 tracking-tight">
          Link Siblings Management
        </h1>
        <p className="text-gray-500 font-medium text-[15px]">
          Manage student sibling relationships and connections.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-[#F0F4FF] rounded-full p-2.5 flex items-center mb-12 shadow-sm border border-indigo-50/50">
        <div className="relative flex-1">
          <Filter className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Find student by name, ID or guardian..." 
            className="w-full bg-white rounded-full py-4 pl-16 pr-14 outline-none text-sm font-bold text-gray-600 placeholder-gray-400 shadow-sm" 
          />
          <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {/* Primary Student */}
      <div className="mb-12">
        <h2 className="text-[22px] font-bold text-gray-800 mb-6 px-1">Primary Student</h2>
        
        <div className="bg-white rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-gray-50 p-8 flex items-center gap-10">
          <div className="relative">
            <img 
              src="https://i.pravatar.cc/150?u=eleanor" 
              alt="Eleanor Vance" 
              className="w-28 h-28 rounded-full border-4 border-[#3634B3]/5 p-1 bg-gray-50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 flex-1">
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Name</span>
              <span className="text-2xl font-extrabold text-gray-900">Eleanor Vance</span>
            </div>

            <div className="flex flex-col border-l border-gray-100 pl-12">
              <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">ID</span>
              <span className="text-2xl font-extrabold text-gray-900">#STU-2023-049</span>
            </div>

            <div className="flex flex-col border-l border-gray-100 pl-12">
              <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Class & Section</span>
              <div className="flex flex-col leading-tight">
                <span className="text-2xl font-extrabold text-gray-900">Grade 12</span>
                <span className="text-[15px] font-bold text-gray-400">Section A (Science)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Linked Siblings */}
      <div>
        <h2 className="text-[22px] font-bold text-gray-800 mb-6 px-1">Linked Siblings</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siblings.map((sib, index) => (
            <div key={index} className="bg-white rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-gray-50 p-8 flex flex-col group">
              <div className="flex items-center gap-4 mb-8">
                <img 
                  src={sib.avatar} 
                  alt={sib.name} 
                  className="w-16 h-16 rounded-full border-2 border-gray-50 shadow-sm"
                />
                <span className="text-xl font-extrabold text-gray-900 leading-none">{sib.name}</span>
              </div>

              <div className="space-y-6 mb-8">
                <div className="flex flex-col">
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Relationship</span>
                  <span className="text-lg font-bold text-gray-800">{sib.relation}</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Class & Section</span>
                  <div className="flex flex-col leading-tight">
                    <span className="text-lg font-bold text-gray-800">{sib.class}</span>
                    <span className="text-[13px] font-bold text-gray-400">{sib.section}</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex justify-end">
                <button className="flex items-center gap-1.5 text-gray-400 hover:text-red-500 transition-colors font-bold text-[12px] uppercase tracking-widest">
                  <Unlink className="w-3.5 h-3.5" />
                  Unlink
                </button>
              </div>
            </div>
          ))}

          {/* Add Sibling Card */}
          <div className="bg-[#3634B3] rounded-[2.5rem] shadow-xl shadow-indigo-200 flex flex-col items-center justify-center p-8 cursor-pointer hover:bg-indigo-700 transition-all group min-h-[350px]">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="text-white w-8 h-8" strokeWidth={3} />
            </div>
            <span className="text-white text-xl font-bold tracking-tight">Link Sibling</span>
          </div>
        </div>
      </div>
    </div>
  );
}