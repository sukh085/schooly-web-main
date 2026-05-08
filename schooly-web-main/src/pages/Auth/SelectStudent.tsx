import { useState } from "react";
import { useNavigate } from "react-router-dom";

const studentsData = [
  {
    name: "Arjun Malhotra",
    grade: "Grade 8 • Section B",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuApj_C7dlhqrvCG7w5LAIYjLMVjj9THgSC26Hnm354MCXkc-tPbPTCi1wtHOK6FvlIyX0PQk33ZA0LFvZf2YAWlUnDiNF75LpqwbrDGO6Rh_J9AzX2XcQS0MKRc1_OSntfortk-QkobFyhLsH-0sihjAAZmUFmMbYIJfVwjG0c0b-g6lxUrRLTq10xAYXv6taEeKWhgPlkoHtiJiC57OXODosuUuePvxcRdBT53F51J1QJLJJZbm0IyVzTHXyyvjbmixEKxIusoO8u5",
  },
  {
    name: "Sanya Malhotra",
    grade: "Grade 4 • Section A",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3gc11brM6ZXPtfLNs7CX2TZZnsUn-8LHySdRz5KM3FoYOd1-lNAL7WfQ_TJRFUXo2asyzvvTUbmYv8lkkD6TVBQDQfHXMyyyojqXldCoAQ_YIsc8iSTu-WofOQefXNFykSOM9Jl9PGjnzyf4C7gz1ZYCW6Bh5nEHJe6Rahk7dFkee6v-Uk9-T9uTdnX4kN1I1u952WeUgYUN-9rV-O-rLcAeWkrzG_2uu386ok5BSrzVmlzWMBFlNfocs9uFZx6W0kTG_BGikjjzA",
  },
];

const SelectStudent = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredStudents = studentsData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (name: string) => {
    localStorage.setItem("student", name);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
    {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-3 bg-white shadow-sm border-b border-outline-variant">
        <span className="text-xl font-bold text-primary">
          EduCore ERP
        </span>

        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined cursor-pointer">
            help
          </span>
          <span className="material-symbols-outlined cursor-pointer">
            language
          </span>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-grow px-6 pt-24">
        {/* TITLE */}
        <div className="text-center mb-10">
          
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="material-symbols-outlined text-blue-600 text-3xl">
                school
              </span>
              <h1 className="text-3xl md:text-4xl font-bold">Select Student</h1>
            </div>
         

          {/* ✅ Added line */}
          <p className="text-gray-500 max-w-xl mx-auto">
            Please select a student profile to access their academic records,
            attendance and fee details.
          </p>
        </div>

        {/* SEARCH */}
        <div className="max-w-md mx-auto mb-10 rounded-lg border border-transparent hover:border-gray-400 focus:border-blue-500 focus:outline-none transition">
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg"
          />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* STUDENT CARDS */}
          {filteredStudents.map((student, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow text-center hover:shadow-lg transition"
            >
              <img
                src={student.img}
                className="w-24 h-24 mx-auto rounded-full mb-4"
                alt={student.name}
              />

              <h3 className="font-bold">{student.name}</h3>
              <p className="text-sm text-blue-600 mb-4">{student.grade}</p>

              {/* BUTTON */}
              <button
                onClick={() => handleSelect(student.name)}
                className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700 transition"
              >
                View Dashboard →
              </button>
            </div>
          ))}

          {/* ADD STUDENT CARD */}
          <div className="p-6 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition">
            <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">
              person_add
            </span>
            <h3 className="font-bold text-gray-500">Add New Student</h3>
            <p className="text-sm text-gray-400">Register another child</p>
          </div>
        </div>
      </main>
      {/* Contact school administration*/}
      <div className="mt-4 mb-8 flex items-center justify-center gap-2 text-sm text-gray-500">
        <span className="material-symbols-outlined text-base">info</span>

        <span>
          Can't find your child?{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Contact school administration
          </span>
        </span>
      </div>
      {/* FOOTER */}
      <footer className="w-full py-4 flex flex-col md:flex-row justify-center items-center gap-4 px-8 bg-slate-50  text-xs text-slate-500">
        <span>© 2024 EduCore Multi-Tenant Systems. All rights reserved.</span>

        <div className="flex gap-4">
          <a className="hover:text-blue-700" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-blue-700" href="#">
            Terms of Service
          </a>
          <a className="hover:text-blue-700" href="#">
            Support
          </a>
        </div>
      </footer>
    </div>
  );
};

export default SelectStudent;
