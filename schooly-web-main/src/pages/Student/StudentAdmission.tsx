import { ChevronDown, Calendar, CloudUpload, FileText, File } from "lucide-react";

export function StudentAdmission() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-gray-900 mb-2">Student Admission Form</h1>
        <p className="text-gray-500 text-sm">
          Add new student enrollment details, academic information,<br />and parent contacts.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8">

        {/* Basic + Academic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Basic Info */}
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">Basic Info</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">First Name</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Last Name</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
              </div>

              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gender</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 appearance-none outline-none focus:ring-2 focus:ring-[#3634B3]">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <ChevronDown className="absolute right-4 top-[38px] text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date of Birth</label>
                <div className="relative">
                  <input type="text" placeholder="07/17/2023" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
                  <Calendar className="absolute right-4 top-[11px] text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>

            </div>
          </div>

          {/* Academic Info */}
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">Academic Info</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Class</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 appearance-none outline-none focus:ring-2 focus:ring-[#3634B3]">
                  <option>Class</option>
                  <option>Grade 9</option>
                  <option>Grade 10</option>
                  <option>Grade 11</option>
                  <option>Grade 12</option>
                </select>
                <ChevronDown className="absolute right-4 top-[38px] text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Section</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 appearance-none outline-none focus:ring-2 focus:ring-[#3634B3]">
                  <option>Section</option>
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                </select>
                <ChevronDown className="absolute right-4 top-[38px] text-gray-400 w-4 h-4 pointer-events-none" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Roll Number</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
              </div>

            </div>
          </div>
        </div>

        {/* Parent Info */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Parent Info</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Father's Name</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mother's Name</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contact Number</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#3634B3]" />
            </div>
          </div>
        </div>

        {/* Documents Upload */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-1">Documents</h2>
          <p className="text-sm text-gray-500 mb-4">FileUpload component</p>

          <div className="border border-dashed border-gray-300 rounded-2xl p-8 bg-[#FAFAFA] flex flex-col items-center justify-center">
            <div className="flex gap-3 mb-3 text-gray-400">
              <CloudUpload className="w-8 h-8" strokeWidth={1.5} />
              <FileText className="w-8 h-8 text-green-500" strokeWidth={1.5} />
              <File className="w-8 h-8 text-indigo-400" strokeWidth={1.5} />
            </div>
            <p className="text-gray-500 text-sm mb-4">Drag-and-drop files uploaded here.</p>
            <button className="bg-[#3634B3] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 shadow-md">
              Browse Files
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-2">
          <button className="bg-[#3634B3] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 shadow-md">
            Save Admission
          </button>
          <button className="bg-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-300">
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}