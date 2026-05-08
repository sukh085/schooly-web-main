import React from "react";

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <div className={`bg-white rounded-2xl shadow-sm p-5 ${className}`}>
    {children}
  </div>
);

const Input: React.FC<{ placeholder?: string }> = ({ placeholder }) => (
  <input
    placeholder={placeholder}
    className="w-full px-4 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500"
  />
);

const Select: React.FC = () => (
  <select className="w-full px-4 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500">
    <option>Select Grade Level</option>
    <option>Primary</option>
    <option>Junior</option>
    <option>Senior</option>
  </select>
);

const StatCard: React.FC<{
  title: string;
  value: string;
  note?: string;
  color?: string;
}> = ({ title, value, note, color = "text-indigo-600" }) => (
  <Card>
    <p className="text-xs text-gray-500">{title}</p>
    <h2 className={`text-2xl font-semibold ${color}`}>{value}</h2>
    {note && <p className="text-xs text-gray-400 mt-1">{note}</p>}
  </Card>
);

const ProgressBar: React.FC<{ value: number }> = ({ value }) => (
  <div className="w-full bg-gray-200 rounded-full h-2">
    <div
      className="bg-indigo-500 h-2 rounded-full"
      style={{ width: `${value}%` }}
    />
  </div>
);

const GradeScalePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Grade Scale Management</h1>
        <p className="text-sm text-gray-500">
          Configure academic performance thresholds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT PANEL */}
        <Card>
          <h2 className="font-semibold mb-4">Create New Grade</h2>

          <div className="space-y-4">
            <Input placeholder="Grade Name (e.g. Distinction)" />
            <Select />

            <div className="flex gap-3">
              <Input placeholder="% From" />
              <Input placeholder="% To" />
            </div>

            <textarea
              placeholder="Description..."
              className="w-full p-3 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              rows={3}
            />

            <button className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition">
              Add Grade Definition
            </button>
          </div>
        </Card>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard title="TOTAL DEFINITIONS" value="08" note="+2 new" />
            <StatCard title="PASS THRESHOLD" value="45%" note="Institutional" />
            <StatCard
              title="AVG PERFORMANCE"
              value="B+"
              note="Calculated live"
              color="text-purple-600"
            />
          </div>

          {/* TABLE */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold">Active Grade List</h2>
              <button className="text-sm text-indigo-600 hover:underline">
                Sort by Percentage
              </button>
            </div>

            <div className="space-y-4">
              {/* ROW */}
              <div className="grid grid-cols-5 items-center gap-4 text-sm">
                <div>
                  <p className="font-medium">Distinction (A+)</p>
                  <p className="text-xs text-gray-400">Top achievement</p>
                </div>
                <div>Senior High</div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">90 - 100</p>
                  <ProgressBar value={95} />
                </div>
                <div>
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                    Active
                  </span>
                </div>
                <div>✏️</div>
              </div>

              <div className="grid grid-cols-5 items-center gap-4 text-sm">
                <div>
                  <p className="font-medium">Credit (B)</p>
                  <p className="text-xs text-gray-400">Above average</p>
                </div>
                <div>Senior High</div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">75 - 89</p>
                  <ProgressBar value={80} />
                </div>
                <div>
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                    Active
                  </span>
                </div>
                <div>✏️</div>
              </div>

              <div className="grid grid-cols-5 items-center gap-4 text-sm">
                <div>
                  <p className="font-medium">Pass (C)</p>
                  <p className="text-xs text-gray-400">Minimum success</p>
                </div>
                <div>Junior High</div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">50 - 74</p>
                  <ProgressBar value={60} />
                </div>
                <div>
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                    Active
                  </span>
                </div>
                <div>✏️</div>
              </div>
            </div>
          </Card>

          {/* FOOTER CARD */}
          <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="font-semibold">Automated Report Sync</h3>
              <p className="text-sm opacity-90">
                Changes will reflect across student report cards instantly.
              </p>
            </div>
            <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-medium">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeScalePage;