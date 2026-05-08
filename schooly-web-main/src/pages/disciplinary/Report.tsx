export default function Report() {
  const students = [
    {
      id: "44920",
      initials: "JW",
      name: "Julian Weaver",
      class: "Grade 10",
      section: "A",
      attendance: "98%",
      scores: [9, 8, 7, 9],
      rating: "Exemplary",
      remarks: "Consistently demonstrates excellent discipline.",
    },
    {
      id: "44952",
      initials: "MA",
      name: "Marcus Avery",
      class: "Grade 10",
      section: "B",
      attendance: "82%",
      scores: [4, 7, 8, 5],
      rating: "Needs Focus",
      remarks: "Recent decline in punctuality and classroom conduct.",
    },
    {
      id: "44911",
      initials: "EL",
      name: "Elena Luna",
      class: "Grade 10",
      section: "A",
      attendance: "96%",
      scores: [10, 9, 10, 9],
      rating: "Exemplary",
      remarks: "Model student with outstanding participation.",
    },
    {
      id: "44890",
      initials: "ST",
      name: "Samuel Tarly",
      class: "Grade 9",
      section: "C",
      attendance: "88%",
      scores: [7, 6, 7, 6],
      rating: "Satisfactory",
      remarks: "Meeting institutional expectations steadily.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-8">

      {/* TOP HEADER */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <p className="uppercase tracking-[4px] text-sm text-indigo-400 font-semibold">
            Disciplinary / Report
          </p>

          <h1 className="text-5xl font-bold text-[#15133C] mt-2">
            Disciplinary Performance Report
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            Monitor student discipline and behavioral analytics.
          </p>
        </div>

        <div className="flex gap-4">

          <button className="bg-white border border-gray-200 px-6 py-3 rounded-2xl shadow-sm hover:shadow-md transition">
            Print
          </button>

          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-7 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
            Download PDF
          </button>

        </div>

      </div>

      {/* FILTER SECTION */}
      <div className="bg-white rounded-[30px] p-6 shadow-sm mb-8">

        <div className="grid grid-cols-4 gap-5">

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
              <option>Section A</option>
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

          <div>
            <label className="text-sm font-semibold text-gray-400">
              STUDENT SEARCH
            </label>

            <input
              type="text"
              placeholder="Filter by student name..."
              className="w-full mt-2 border border-gray-200 rounded-2xl p-4 outline-none"
            />
          </div>

        </div>

      </div>

      {/* ANALYTICS CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-8">

        {/* CARD 1 */}
        <div className="bg-white rounded-[30px] p-7 shadow-sm">

          <div className="flex justify-between items-center">

            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-2xl">
              ⭐
            </div>

            <span className="bg-green-100 text-green-600 text-sm px-4 py-1 rounded-full font-semibold">
              +12%
            </span>

          </div>

          <p className="text-gray-500 mt-8 text-lg">
            Total High Performers
          </p>

          <div className="flex items-end gap-3 mt-2">

            <h2 className="text-6xl font-bold text-[#15133C]">
              128
            </h2>

            <p className="text-gray-400 text-xl mb-2">
              /450
            </p>

          </div>

          <div className="w-full h-3 bg-gray-100 rounded-full mt-8 overflow-hidden">
            <div className="h-full bg-green-500 rounded-full w-[68%]"></div>
          </div>

        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-[30px] p-7 shadow-sm">

          <div className="flex justify-between items-center">

            <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-2xl">
              ⚠️
            </div>

            <span className="bg-orange-100 text-orange-500 text-sm px-4 py-1 rounded-full font-semibold">
              -4%
            </span>

          </div>

          <p className="text-gray-500 mt-8 text-lg">
            Needs Improvement
          </p>

          <div className="flex items-end gap-3 mt-2">

            <h2 className="text-6xl font-bold text-[#15133C]">
              42
            </h2>

            <p className="text-gray-400 text-xl mb-2">
              Students
            </p>

          </div>

          <div className="w-full h-3 bg-gray-100 rounded-full mt-8 overflow-hidden">
            <div className="h-full bg-orange-400 rounded-full w-[35%]"></div>
          </div>

        </div>

        {/* CARD 3 */}
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-600 rounded-[30px] p-8 shadow-xl text-white relative overflow-hidden">

          <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-white/10 rounded-full"></div>

          <p className="text-xl opacity-90">
            Overall Module Health
          </p>

          <h2 className="text-7xl font-bold mt-5">
            94.2%
          </h2>

          <p className="mt-6 leading-8 text-white/90">
            System-wide disciplinary adherence is currently above
            the quarterly benchmark by 2.1%.
          </p>

          <button className="mt-8 bg-white/20 hover:bg-white/30 transition px-6 py-3 rounded-2xl font-semibold">
            View Deep Insights
          </button>

        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-[35px] overflow-hidden shadow-sm">

        {/* TABLE HEADER */}
        <div className="flex justify-between items-center p-8 border-b border-gray-100">

          <h2 className="text-2xl font-semibold text-[#15133C]">
            Student Performance Matrix
          </h2>

          <div className="flex gap-4 text-gray-400 text-xl">
            <button>☰</button>
            <button>⋮</button>
          </div>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-[#fafbff]">

              <tr className="text-left text-gray-400 text-sm uppercase tracking-wider">

                <th className="p-6">Student Name</th>
                <th className="p-6">Class</th>
                <th className="p-6">Attendance</th>
                <th className="p-6">Parameter Scores</th>
                <th className="p-6">Overall Rating</th>
                <th className="p-6">Remarks</th>
                <th className="p-6">Actions</th>

              </tr>

            </thead>

            <tbody>

              {students.map((s, i) => (

                <tr
                  key={i}
                  className="border-t border-gray-100 hover:bg-[#fafbff] transition"
                >

                  {/* STUDENT */}
                  <td className="p-6">

                    <div className="flex items-center gap-4">

                      <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">
                        {s.initials}
                      </div>

                      <div>
                        <h3 className="font-bold text-[#15133C] text-lg">
                          {s.name}
                        </h3>

                        <p className="text-gray-400 text-sm">
                          ID: #{s.id}
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* CLASS */}
                  <td className="p-6">
                    <div>
                      <p className="font-semibold">{s.class}</p>
                      <p className="text-gray-400">{s.section}</p>
                    </div>
                  </td>

                  {/* ATTENDANCE */}
                  <td className="p-6">
                    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold">
                      {s.attendance}
                    </span>
                  </td>

                  {/* SCORES */}
                  <td className="p-6">

                    <div className="flex gap-2">

                      {s.scores.map((score, idx) => (

                        <div
                          key={idx}
                          className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold"
                        >
                          {score}
                        </div>

                      ))}

                    </div>

                  </td>

                  {/* RATING */}
                  <td className="p-6">

                    <span
                      className={`px-5 py-2 rounded-full text-sm font-semibold ${
                        s.rating === "Exemplary"
                          ? "bg-green-100 text-green-700"
                          : s.rating === "Needs Focus"
                          ? "bg-orange-100 text-orange-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {s.rating}
                    </span>

                  </td>

                  {/* REMARKS */}
                  <td className="p-6 text-gray-500 max-w-xs">
                    {s.remarks}
                  </td>

                  {/* ACTION */}
                  <td className="p-6">

                    <button className="text-indigo-600 font-bold hover:underline">
                      VIEW PROFILE
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center p-8 border-t border-gray-100">

          <p className="text-gray-400">
            Showing 1 to 4 of 42 students
          </p>

          <div className="flex gap-3">

            <button className="w-11 h-11 rounded-full border border-gray-200">
              ←
            </button>

            <button className="w-11 h-11 rounded-full bg-indigo-600 text-white">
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

    </div>
  );
}