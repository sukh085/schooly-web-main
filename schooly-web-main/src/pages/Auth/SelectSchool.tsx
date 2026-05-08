import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

const SelectSchool = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const schools = [
    {
      name: "Greenwood Academy",
      role: "Teacher",
      location: "Main Campus • District 4",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdnIcVuQ-IOzbr2PAnt74ClrgFV_IJeF-9v_q0giFkyumqtsV8YT1n4AzSgYbC48DwZZesSrOz6QNEY8XkiTO95X9ngCfnmJ_dxOtrrCJZwOchJxmgVPun9uKqp1R8Lf1UK1dAgaKkToQh6MUAou6yhpfWyWT6Sv9ljcP6aFBKYUdW8sewFEwHJ3N2Ekf5lt7cJn7Krpeba2rsjLiJkWpKIQ8kM5lB-ttz84at4KOVzHNaIv50BZTBrkOSjzL10Edup666vGOGb8mN"
    },
    {
      name: "St. Peters International",
      role: "Parent",
      location: "Primary Wing • Urban Center",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuABjBHD-l20o6u5b-bgNveI3_P1aV06Q9bP3Z9xsyE6wcg_aRdN9vb0HF_EEGyEnakm2Zse2xwpXz3mmLfDS0apjU8LWzLopWs9S7ifxIyz7djhyZ408ZFOl_-G771oXkUT_Vo4P-rPdvOfsIoYz8aP0H1yfwpx4eq_7XCb14SGJrumptnkedUH0_xq9mGEOEJNG1-MMJQLY8tFQOxErKbNaSznxiwZUEkvjJJGYWYai2N3MWznCp9jUXsZBGIgFGdziCG2EfWdAa1Q"
    },
    {
      name: "Delhi Public School",
      role: "Student",
      location: "Primary Wing • Bypass",
      img: "/DPS.jpg"
    }
  ];

  const filteredSchools = schools.filter((school) =>
    school.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ handle click
  const handleEnter = () => {
    const isNetworkError = Math.random() < 0.3; // simulate error

    if (isNetworkError) {
      navigate("/error");
      return;
    }

    navigate("/selectstudent"); // ✅ correct route
  };

  // ✅ search → no result → error page
  useEffect(() => {
    if (search && filteredSchools.length === 0) {
      navigate("/error");
    }
  }, [search, filteredSchools, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">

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
      <main className="grow pt-24 pb-16 px-6 max-w-6xl mx-auto w-full">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">
            Choose your School
          </h1>
          <p className="text-gray-500">
            You are logged into {schools.length} schools
          </p>
        </div>

        {/* SEARCH */}
        <div className="max-w-md mx-auto mb-10 rounded-lg border border-transparent hover:border-gray-400 focus:border-blue-500 focus:outline-none transition">
          <div className="flex items-center border rounded-lg px-4 py-2 bg-white focus-within:border-blue-500">
            <span className="material-symbols-outlined text-gray-400 mr-2">
              search
            </span>
            <input
              type="text"
              placeholder="Search school..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none bg-transparent text-sm"
            />
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {filteredSchools.map((school, index) => (
            <div
              key={index}
              onClick={handleEnter}
              className="group relative bg-white rounded-xl p-8 shadow-sm hover:shadow-xl hover:border-blue-400 transition cursor-pointer flex flex-col items-center text-center hover:scale-[1.03]"
            >
              <div className="absolute top-4 right-4 bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
                {school.role}
              </div>

              <div className="w-24 h-24 mb-6 rounded-xl overflow-hidden">
                <img
                  src={school.img}
                  className="w-full h-full object-cover"
                />
              </div>

              <h2 className="text-xl font-bold mb-2">
                {school.name}
              </h2>

              <p className="text-sm text-gray-500 mb-6">
                {school.location}
              </p>

              <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition">
                Enter School
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </div>
            </div>
          ))}

        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-500 py-4 ">
        © 2026 EduCore Systems
      </footer>
    </div>
  );
};

export default SelectSchool;