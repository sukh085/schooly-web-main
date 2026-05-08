export default function Assessment() {
  const students = [
    {
      name: "Adrian Thompson",
      id: "#23401",
      avatar: "AT",
      discipline: "A",
      punctuality: "B",
      cleanliness: "A",
      social: "4",
      uniform: "A",
      leadership: "5",
    },
    {
      name: "Beatrice Miller",
      id: "#23412",
      avatar: "BM",
      discipline: "C",
      punctuality: "A",
      cleanliness: "B",
      social: "3",
      uniform: "A",
      leadership: "2",
    },
    {
      name: "Carlos Delgado",
      id: "#23455",
      avatar: "CD",
      discipline: "A",
      punctuality: "A",
      cleanliness: "A",
      social: "5",
      uniform: "B",
      leadership: "4",
    },
    {
      name: "Diana Prince",
      id: "#23489",
      avatar: "DP",
      discipline: "B",
      punctuality: "B",
      cleanliness: "C",
      social: "2",
      uniform: "A",
      leadership: "3",
    },
  ];

  const getBadgeStyle = (value: string) => {
    if (value === "A" || value === "5" || value === "4") {
      return "bg-indigo-100 text-indigo-700";
    }

    if (value === "C" || value === "2") {
      return "bg-red-100 text-red-600";
    }

    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <p className="uppercase tracking-[4px] text-sm text-indigo-400 font-semibold">
            Disciplinary / Assessment
          </p>

          <h1 className="text-5xl font-bold text-[#16144a] mt-2">
            Student Behavior Assessment
          </h1>

        </div>

        <button className="bg-gradient-to-r from-indigo-700 to-blue-700 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-105 transition">
          Save Assessment
        </button>

      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-[30px] shadow-sm p-6 mb-8">

        <div className="grid grid-cols-4 gap-5 items-end">

          <div>

            <label className="text-sm font-semibold text-gray-400">
              CLASS
            </label>

            <select className="w-full mt-2 border border-gray-200 rounded-2xl p-4 outline-none">
              <option>Grade 10</option>
            </select>

          </div>

          <div>

            <label className="text-sm font-semibold text-gray-400">
              SECTION
            </label>

            <select className="w-full mt-2 border border-gray-200 rounded-2xl p-4 outline-none">
              <option>A</option>
            </select>

          </div>

          <div>

            <label className="text-sm font-semibold text-gray-400">
              MONTH
            </label>

            <select className="w-full mt-2 border border-gray-200 rounded-2xl p-4 outline-none">
              <option>October 2023</option>
            </select>

          </div>

          <button className="bg-indigo-50 text-indigo-700 rounded-2xl py-4 font-semibold hover:bg-indigo-100 transition">
            Search
          </button>

        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-[35px] overflow-hidden shadow-sm mb-10">

        {/* TABLE HEADER */}
        <div className="bg-[#fafbff] border-b border-gray-100">

          <div className="grid grid-cols-7 gap-4 px-8 py-6 text-sm uppercase tracking-wider text-gray-400 font-semibold">

            <div>Student Name</div>
            <div>Discipline</div>
            <div>Punctuality</div>
            <div>Cleanliness</div>
            <div>Social Skills</div>
            <div>Uniform</div>
            <div>Leadership</div>

          </div>

        </div>

        {/* TABLE BODY */}
        {students.map((student, index) => (

          <div
            key={index}
            className="grid grid-cols-7 gap-4 px-8 py-6 border-b border-gray-100 hover:bg-[#fafbff] transition items-center"
          >

            {/* STUDENT */}
            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">
                {student.avatar}
              </div>

              <div>

                <h3 className="font-bold text-[#16144a] text-lg">
                  {student.name}
                </h3>

                <p className="text-gray-400 text-sm">
                  ID: {student.id}
                </p>

              </div>

            </div>

            {/* DISCIPLINE */}
            <div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${getBadgeStyle(
                  student.discipline
                )}`}
              >
                {student.discipline}
              </div>

            </div>

            {/* PUNCTUALITY */}
            <div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${getBadgeStyle(
                  student.punctuality
                )}`}
              >
                {student.punctuality}
              </div>

            </div>

            {/* CLEANLINESS */}
            <div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${getBadgeStyle(
                  student.cleanliness
                )}`}
              >
                {student.cleanliness}
              </div>

            </div>

            {/* SOCIAL */}
            <div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${getBadgeStyle(
                  student.social
                )}`}
              >
                {student.social}
              </div>

            </div>

            {/* UNIFORM */}
            <div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${getBadgeStyle(
                  student.uniform
                )}`}
              >
                {student.uniform}
              </div>

            </div>

            {/* LEADERSHIP */}
            <div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${getBadgeStyle(
                  student.leadership
                )}`}
              >
                {student.leadership}
              </div>

            </div>

          </div>

        ))}

        {/* PAGINATION */}
        <div className="flex justify-between items-center px-8 py-6">

          <p className="text-gray-400">
            Showing 4 of 32 students in Grade 10-A
          </p>

          <div className="flex gap-3">

            <button className="w-11 h-11 rounded-full border border-gray-200">
              ←
            </button>

            <button className="w-11 h-11 rounded-full bg-indigo-700 text-white">
              1
            </button>

            <button className="w-11 h-11 rounded-full border border-gray-200">
              2
            </button>

            <button className="w-11 h-11 rounded-full border border-gray-200">
              3
            </button>

            <button className="w-11 h-11 rounded-full border border-gray-200">
              →
            </button>

          </div>

        </div>

      </div>

      {/* ANALYTICS CARDS */}
      <div className="grid grid-cols-3 gap-6">

        {/* CARD 1 */}
        <div className="bg-white rounded-[30px] p-7 shadow-sm">

          <div className="flex items-center gap-5">

            <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl">
              ✔
            </div>

            <div>

              <p className="text-gray-400 font-semibold">
                COMPLETION RATE
              </p>

              <h2 className="text-5xl font-bold text-[#16144a] mt-2">
                84%
              </h2>

            </div>

          </div>

          <div className="w-full h-3 bg-gray-100 rounded-full mt-8 overflow-hidden">
            <div className="w-[84%] h-full bg-indigo-700 rounded-full"></div>
          </div>

        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-[30px] p-7 shadow-sm">

          <div className="flex items-center gap-5">

            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-2xl">
              ↗
            </div>

            <div>

              <p className="text-gray-400 font-semibold">
                AVERAGE RATING
              </p>

              <h2 className="text-5xl font-bold text-[#16144a] mt-2">
                4.2 / 5
              </h2>

              <p className="text-green-600 mt-2 font-medium">
                +0.3 from last month
              </p>

            </div>

          </div>

        </div>

        {/* CARD 3 */}
        <div className="bg-gradient-to-r from-indigo-700 to-blue-700 rounded-[30px] p-7 shadow-xl text-white">

          <div className="flex items-center gap-5">

            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
              ⚠
            </div>

            <div>

              <p className="text-white/80 font-semibold">
                CRITICAL ISSUES
              </p>

              <h2 className="text-5xl font-bold mt-2">
                03 Students
              </h2>

              <p className="text-white/80 mt-2">
                Requiring immediate assessment
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}