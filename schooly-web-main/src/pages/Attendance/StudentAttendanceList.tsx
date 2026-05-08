import { useState } from "react";
import { Icon } from "../../components/ui/Icon";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

export default function StudentAttendanceList() {
  const [students, setStudents] = useState([
    {
      id: "01",
      roll: "20231001",
      name: "Alexander Mitchell",
      img: "https://i.pravatar.cc/40?img=12",
      status: "present",
    },
    {
      id: "02",
      roll: "20231002",
      name: "Beatrix Weaver",
      img: "https://i.pravatar.cc/40?img=22",
      status: "absent",
    },
    {
      id: "03",
      roll: "20231003",
      name: "Caleb Porter",
      img: "https://i.pravatar.cc/40?img=32",
      status: "leave",
    },
    {
      id: "04",
      roll: "20231004",
      name: "Diana Ross",
      img: "https://i.pravatar.cc/40?img=45",
      status: "present",
    },
  ]);

  // 🔥 status change function
  const handleStatusChange = (id: string, status: string) => {
    setStudents((prev) =>
      prev.map((stu) =>
        stu.id === id ? { ...stu, status } : stu
      )
    );
  };

  return (
    <section className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">
          Student Attendance List
        </h2>

        <div className="flex gap-3">
          <Button className="bg-white border border-gray-300 text-gray-700 shadow-sm hover:bg-gray-50 transition">
            Mark As Holiday
          </Button>

          <Button className="bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transition">
            Save Attendance
          </Button>
        </div>
      </div>

      {/* FILTER CARD */}
      <Card className="p-6 flex flex-col md:flex-row items-end gap-6 bg-[#f9fafc] rounded-2xl shadow-sm border border-gray-200">
        <div className="flex flex-1 gap-4">
          <div className="flex flex-col flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">Class</p>
            <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white">
              <option>Class 10-A</option>
            </select>
          </div>

          <div className="flex flex-col flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">Section</p>
            <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white">
              <option>All</option>
            </select>
          </div>

          <div className="flex flex-col flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">
              Date Picker
            </p>
            <div className="relative">
              <input
                type="text"
                value="Oct 24, 2023"
                readOnly
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white"
              />
              <Icon
                name="calendar_today"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="w-full md:w-[260px] relative">
          <Icon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white"
          />
        </div>
      </Card>

      {/* TABLE */}
      <Card className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
        {/* HEADER */}
        <div className="grid grid-cols-6 bg-[#eef2f7] px-6 py-4 text-sm font-semibold text-gray-600">
          <span>Admission No.</span>
          <span>Roll Number</span>
          <span className="col-span-2">Name</span>
          <span>Attendance</span>
          <span className="text-center">Note</span>
        </div>

        {/* ROWS */}
        {students.map((student, i) => (
          <div
            key={student.id}
            className={`grid grid-cols-6 items-center px-6 py-5 transition-all duration-300 ${
              i !== students.length - 1
                ? "border-b border-gray-100"
                : ""
            } hover:bg-gray-50`}
          >
            <span className="text-gray-700">{student.id}</span>
            <span className="text-gray-700">{student.roll}</span>

            {/* NAME */}
            <div className="col-span-2 flex items-center gap-3">
              <img
                src={student.img}
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-medium text-gray-800">
                {student.name}
              </span>
            </div>

            {/* 🔥 SMOOTH INTERACTIVE BUTTONS */}
            <div className="flex items-center bg-gray-100 rounded-full p-1 gap-1 w-fit">
              {["present", "absent", "leave"].map((type) => (
                <button
                  key={type}
                  onClick={() =>
                    handleStatusChange(student.id, type)
                  }
                  className={`px-4 py-1.5 text-xs rounded-full font-medium
                  transition-all duration-300 ease-in-out transform
                  ${
                    student.status === type
                      ? type === "present"
                        ? "bg-green-500 text-white shadow-md scale-105"
                        : type === "absent"
                        ? "bg-red-500 text-white shadow-md scale-105"
                        : "bg-yellow-400 text-white shadow-md scale-105"
                      : "text-gray-500 hover:bg-gray-200 hover:scale-95"
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            {/* NOTE */}
            <div className="flex justify-center">
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-300 hover:scale-110">
                <Icon
                  name="description"
                  className="text-gray-500 text-lg"
                />
              </button>
            </div>
          </div>
        ))}
      </Card>
    </section>
  );
}