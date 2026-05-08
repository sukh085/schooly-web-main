import { Icon } from "../components/ui/Icon";

export function AdminDashboard() {
  return (
    <div className="bg-[#f6f8ff] min-h-screen text-[#0b1c30] font-['Inter']">

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center px-10 py-4 bg-white/70 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center gap-8">
          <h1 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">
            The Academic Curator
          </h1>

          <div className="hidden lg:flex items-center bg-[#eef2ff] px-4 py-2 rounded-full gap-2">
            <Icon name="search" className="text-gray-400 text-sm" />
            <input
              placeholder="Quick search..."
              className="bg-transparent outline-none text-sm w-60"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-indigo-600">
              2023-24 Session
            </p>
            <p className="text-[10px] text-gray-400">
              Last synced: 2m ago
            </p>
          </div>

          <button className="p-2 rounded-full hover:bg-gray-100">
            <Icon name="notifications" />
          </button>

          <button className="p-2 rounded-full hover:bg-gray-100">
            <Icon name="translate" />
          </button>

          <div className="w-10 h-10 rounded-full bg-gray-300" />
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="p-10 space-y-8">

        {/* ACTION BUTTONS */}
        <div className="flex gap-4">
          {[
            { label: "Add Student", icon: "person_add", color: "bg-indigo-100 text-indigo-600" },
            { label: "Collect Fees", icon: "account_balance_wallet", color: "bg-purple-100 text-purple-600" },
            { label: "Mark Attendance", icon: "how_to_reg", color: "bg-green-100 text-green-600" },
          ].map((btn) => (
            <button
              key={btn.label}
              className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-sm hover:shadow-md"
            >
              <div className={`p-2 rounded-lg ${btn.color}`}>
                <Icon name={btn.icon} />
              </div>
              <span className="font-semibold text-sm font-['Manrope']">
                {btn.label}
              </span>
            </button>
          ))}
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-5 gap-6">
          {[
            { title: "Fee Collection", value: "$128,450", change: "+12%", icon: "payments" },
            { title: "Expenses", value: "$42,100", change: "+4%", icon: "receipt_long" },
            { title: "Students", value: "94.2%", change: "Good", icon: "groups" },
            { title: "Teachers", value: "98.5%", change: "Stable", icon: "badge" },
            { title: "Total", value: "1,842", change: "+15", icon: "school" },
          ].map((card) => (
            <div className="bg-white p-5 rounded-2xl shadow-sm relative">
              <p className="text-xs text-gray-400">{card.title}</p>
              <h2 className="text-2xl font-bold">{card.value}</h2>
              <p className="text-xs text-indigo-500">{card.change}</p>
              <Icon className="absolute right-2 bottom-2 opacity-10" name={card.icon} />
            </div>
          ))}
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-12 gap-6">

          {/* LEFT */}
          <div className="col-span-4 space-y-6">

            {/* Birthday */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-2xl text-white">
              <h3 className="mb-4 font-semibold flex gap-2">
                <Icon name="cake" /> Student Birthdays
              </h3>

              <div className="space-y-3">
                {["Sarah", "David"].map((n) => (
                  <div className="flex justify-between bg-white/10 p-3 rounded-xl">
                    <span>{n}</span>
                    <button className="bg-white text-indigo-600 px-3 rounded-full text-xs">
                      Wish
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tip */}
            <div className="bg-indigo-50 p-5 rounded-2xl flex justify-between">
              <p className="text-sm">Financial health is strong.</p>
              <Icon name="lightbulb" />
            </div>
          </div>

          {/* CENTER */}
          <div className="col-span-4 space-y-6">

            {/* Earning */}
           <div className="bg-white p-6 rounded-2xl shadow-sm">
  <div className="flex justify-between mb-4">
    <h3 className="font-semibold">Earning Mode</h3>
    <Icon name="more_vert" />
  </div>

  <div className="flex flex-col items-center">

    {/* DONUT */}
    <div className="relative w-40 h-40">
      <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 120 120">
        
        {/* background */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#eef2ff"
          strokeWidth="12"
          fill="none"
        />

        {/* gradient */}
        <defs>
          <linearGradient id="earningGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
        </defs>

        {/* progress (82%) */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="url(#earningGradient)"
          strokeWidth="12"
          fill="none"
          strokeDasharray="314"
          strokeDashoffset={314 - (314 * 82) / 100}
          strokeLinecap="round"
        />
      </svg>

      {/* center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-xl font-bold">82%</p>
        <span className="text-[10px] text-gray-400">AUTO-PAY</span>
      </div>
    </div>

    {/* legend */}
    <div className="flex gap-6 mt-4 text-[11px] text-gray-500">
      <span className="flex items-center gap-1">
        <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
        Online (82%)
      </span>
      <span className="flex items-center gap-1">
        <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
        Cash/Other (18%)
      </span>
    </div>
  </div>
</div>

          </div>

          {/* RIGHT */}
          <div className="col-span-4 space-y-6">

            {/* Fee Distribution */}
            <div className="bg-white p-6 rounded-2xl shadow-sm">
  <div className="flex justify-between mb-4">
    <h3 className="font-semibold">Fee Distribution</h3>
    <Icon name="more_vert" />
  </div>

  <div className="flex flex-col items-center">

    {/* DONUT */}
    <div className="relative w-40 h-40">
      <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 120 120">

        {/* background */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#eef2ff"
          strokeWidth="12"
          fill="none"
        />

        {/* segments */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#4f46e5"
          strokeWidth="12"
          fill="none"
          strokeDasharray="204 314"
          strokeLinecap="round"
        />

        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#22c55e"
          strokeWidth="12"
          fill="none"
          strokeDasharray="63 314"
          strokeDashoffset="-204"
          strokeLinecap="round"
        />

        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#9333ea"
          strokeWidth="12"
          fill="none"
          strokeDasharray="31 314"
          strokeDashoffset="-267"
          strokeLinecap="round"
        />

        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#cbd5f5"
          strokeWidth="12"
          fill="none"
          strokeDasharray="16 314"
          strokeDashoffset="-298"
          strokeLinecap="round"
        />
      </svg>

      {/* center icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm">
          ₹
        </div>
      </div>
    </div>

    {/* legend */}
    <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-4 text-[11px] text-gray-500">
      <span className="flex items-center gap-1">
        <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
        Tuition (65%)
      </span>

      <span className="flex items-center gap-1">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        Transport (20%)
      </span>

      <span className="flex items-center gap-1">
        <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
        Sports (10%)
      </span>

      <span className="flex items-center gap-1">
        <span className="w-2 h-2 bg-indigo-200 rounded-full"></span>
        Library (5%)
      </span>
    </div>
  </div>
</div>

          </div>
        </div>

        {/* ================= BOTTOM SECTION (FIXED) ================= */}
       {/* ================= UPDATED BOTTOM SECTION ================= */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  {/* ================= CARD 1 ================= */}
  <div className="bg-white rounded-2xl p-6 shadow-sm">
    <h2 className="text-lg font-semibold text-[#0b1c30]">
      Monthly Financial Overview
    </h2>
    <p className="text-sm text-gray-400 mb-4">
      Revenue vs Operating Cost
    </p>

    <div className="flex items-end gap-4 h-40">
      {[
        { h: "60%", color: "bg-indigo-200" },
        { h: "40%", color: "bg-red-200" },
        { h: "70%", color: "bg-indigo-300" },
        { h: "35%", color: "bg-red-200" },
        { h: "85%", color: "bg-indigo-400" },
        { h: "45%", color: "bg-red-300" },
        { h: "100%", color: "bg-indigo-600" },
        { h: "60%", color: "bg-indigo-300" },
        { h: "75%", color: "bg-indigo-200" },
        { h: "40%", color: "bg-red-200" },
      ].map((bar, i) => (
        <div
          key={i}
          className={`w-4 rounded ${bar.color}`}
          style={{ height: bar.h }}
        />
      ))}
    </div>

    <div className="flex justify-between text-xs text-gray-400 mt-3">
      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
        <span key={m}>{m}</span>
      ))}
    </div>
  </div>

  {/* ================= CARD 2 ================= */}
  <div className="bg-white rounded-2xl p-6 shadow-sm">
    <div className="flex justify-between items-center">
      <h2 className="text-lg font-semibold text-[#0b1c30]">
        Class-wise Student Distribution
      </h2>
      <button className="text-xs bg-gray-100 px-3 py-1 rounded-lg">
        ALL GRADES
      </button>
    </div>

    <div className="mt-6 space-y-4">
      {[
        { label: "PRIMARY (K-5)", value: 742, width: "90%", color: "bg-indigo-600" },
        { label: "MIDDLE SCHOOL (6-8)", value: 520, width: "70%", color: "bg-purple-500" },
        { label: "HIGH SCHOOL (9-12)", value: 580, width: "80%", color: "bg-green-600" },
      ].map((item) => (
        <div key={item.label}>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500">{item.label}</span>
            <span className="text-gray-400">{item.value} STUDENTS</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full">
            <div
              className={`h-2 rounded-full ${item.color}`}
              style={{ width: item.width }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* ================= CARD 3 ================= */}
  <div className="bg-white rounded-2xl p-6 shadow-sm">
    <h2 className="text-lg font-semibold text-[#0b1c30]">
      Student Balance Sheet per Class
    </h2>
    <p className="text-sm text-gray-400 mb-6">
      Total outstanding payments by grade level
    </p>

    <div className="flex items-end justify-between h-40">
      {[
        { h: "40%" },
        { h: "65%" },
        { h: "100%", active: true },
        { h: "60%" },
        { h: "35%" },
      ].map((bar, i) => (
        <div
          key={i}
          className={`w-12 rounded-2xl ${
            bar.active
              ? "bg-gradient-to-b from-purple-500 to-indigo-600"
              : "bg-gray-200"
          }`}
          style={{ height: bar.h }}
        />
      ))}
    </div>

    <div className="flex justify-between text-xs text-gray-400 mt-3">
      {["GR 6", "GR 7", "GR 8", "GR 9", "GR 10"].map((g) => (
        <span key={g}>{g}</span>
      ))}
    </div>
  </div>

  {/* ================= CARD 4 ================= */}
  <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between">
    <div>
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-[#0b1c30]">
          Yearly Financial Overview
        </h2>
        <button className="text-gray-400">⬇</button>
      </div>

      <div className="relative h-40 mt-6">
        <svg viewBox="0 0 300 100" className="w-full h-full">
          <path
            d="M0,80 C50,85 80,70 120,60 C160,50 180,40 220,30 C250,25 280,20 300,25"
            fill="none"
            stroke="#4f46e5"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="flex justify-between text-xs text-gray-400 mt-2">
        <span>2019</span>
        <span>2020</span>
        <span>2021</span>
        <span>2022</span>
        <span>2023 EST</span>
      </div>
    </div>

    <div className="flex justify-between items-center mt-6">
      <div>
        <p className="text-xs text-gray-400">Projected Surplus</p>
        <p className="text-xl font-semibold text-green-600">
          +$24,500.00
        </p>
      </div>

      <button className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-lg text-sm">
        VIEW FULL REPORT
      </button>
    </div>
  </div>

</div>

      </div>
    </div>
  );
}