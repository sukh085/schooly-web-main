import { useState } from "react";
import {
  Search,
  ChevronDown,
  Lock,
  Calendar,
  BookOpen,
  Lightbulb,
  ChevronRight,
  Clock,
  CheckCircle2,
  Plus,
  Save,
  ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PlanStatus = "completed" | "ongoing" | "upcoming";

interface RecentPlanner {
  id: number;
  grade: string;
  subject: string;
  topic: string;
  date: string;
  time: string;
  status: PlanStatus;
  isNew?: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const recentPlanners: RecentPlanner[] = [
  {
    id: 1,
    grade: "Class 10 A",
    subject: "Thermodynamics Lab",
    topic: "Introduction to First Law",
    date: "Tomorrow, 10:30 AM",
    time: "10:30 AM",
    status: "ongoing",
  },
  {
    id: 2,
    grade: "Class 12 C",
    subject: "Inorganic Chemistry",
    topic: "Periodic Table Trends",
    date: "Today, 08:00 AM",
    time: "08:00 AM",
    status: "completed",
  },
  {
    id: 3,
    grade: "Class 10 C",
    subject: "Vector Calculus",
    topic: "Cross Products & Relations",
    date: "Oct 26, 02:00 PM",
    time: "02:00 PM",
    status: "upcoming",
  },
  {
    id: 4,
    grade: "",
    subject: "",
    topic: "",
    date: "",
    time: "",
    status: "upcoming",
    isNew: true,
  },
];

const weeklyProgress = [
  { label: "Grade 10 Physics", percent: 82, color: "bg-indigo-500" },
  { label: "Grade 11 Chemistry", percent: 46, color: "bg-indigo-300" },
];

const statusConfig: Record<
  PlanStatus,
  { pill: string; dot: string; label: string; icon: React.ReactNode }
> = {
  completed: {
    pill: "bg-emerald-50 text-emerald-600 border-emerald-100",
    dot: "bg-emerald-500",
    label: "Completed",
    icon: <CheckCircle2 className="w-3 h-3" />,
  },
  ongoing: {
    pill: "bg-indigo-50 text-indigo-600 border-indigo-100",
    dot: "bg-indigo-500",
    label: "Ongoing",
    icon: <Clock className="w-3 h-3" />,
  },
  upcoming: {
    pill: "bg-amber-50 text-amber-600 border-amber-100",
    dot: "bg-amber-400",
    label: "Upcoming",
    icon: <Calendar className="w-3 h-3" />,
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function FormSelect({
  label,
  options,
  placeholder,
}: {
  label: string;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        {label}
      </label>
      <div className="relative">
        <select
          defaultValue=""
          className="w-full appearance-none bg-[#f4f7ff] text-gray-600 text-sm rounded-xl px-3 py-2.5 pr-8 outline-none cursor-pointer focus:bg-indigo-50 transition-colors"
        >
          <option value="" disabled>
            {placeholder ?? `Select ${label}`}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5 pointer-events-none" />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: PlanStatus }) {
  const cfg = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${cfg.pill}`}
    >
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export const ManagePlanner = () => {
  const [teacherName] = useState("Prof. Sarah Jenkins");

  return (
    <div className="p-6 max-w-7xl mx-auto w-full">
      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
        <span className="hover:text-indigo-600 cursor-pointer transition-colors">
          Lesson Module
        </span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-indigo-600 font-semibold">Manage Planner</span>
      </div>

      {/* ── Page Header ── */}
      <div className="mb-6">
        <h1 className="text-[28px] font-bold text-[#1e1e2d] leading-tight">
          Manage Planner
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Streamline your teaching itinerary and resource mapping.
        </p>
      </div>

      {/* ── Top Search Bar ── */}
      <div className="bg-white rounded-[32px] px-8 py-6 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.08)] mb-8 border border-gray-50">
        <div className="flex flex-wrap items-end gap-5">
          {/* Teacher Name */}
          <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">
              Teacher Name
            </label>
            <div className="relative">
              <input
                type="text"
                value={teacherName}
                readOnly
                className="w-full bg-[#f8faff] text-[#1e1e2d] font-bold text-sm rounded-full px-5 py-3.5 pr-11 outline-none border border-transparent focus:border-indigo-100 transition-colors"
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Plan Date */}
          <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">
              Plan Date
            </label>
            <div className="relative">
              <input
                type="date"
                placeholder="mm/dd/yyyy"
                className="w-full bg-[#f8faff] text-[#1e1e2d] font-bold text-sm rounded-full px-5 py-3.5 pr-11 outline-none cursor-pointer border border-transparent focus:border-indigo-100 transition-colors"
              />
            </div>
          </div>

          {/* Search Plans Button */}
          <button className="h-[50px] px-8 bg-[#f4f6ff] hover:bg-indigo-50 text-indigo-600 text-sm font-bold rounded-full flex items-center justify-center gap-2 transition-all">
            <Search className="w-4 h-4 stroke-[2.5]" />
            Search Plans
          </button>
        </div>
      </div>

      {/* ── Main Content Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 mb-8">
        {/* ── Left: Daily Teaching Plan Form ── */}
        <div className="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.08)]">
          {/* Form Header */}
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-200">
              <BookOpen className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1e1e2d] leading-tight">
                Daily Teaching Plan
              </h2>
              <p className="text-[11px] text-gray-400">SESSION ENTRY FORM</p>
            </div>
          </div>

          {/* Grid Form Fields */}
          <div className="grid grid-cols-2 gap-15 mb-4">
            <FormSelect
              label="Class"
              options={["Grade 10 A", "Grade 10 B", "Grade 11 A", "Grade 12 C"]}
              placeholder="Select Class"
            />
            <FormSelect
              label="Section"
              options={["Section A", "Section B", "Section C"]}
              placeholder="Select Section"
            />
          </div>

          <div className="grid grid-cols-2 gap-15 mb-4">
            <FormSelect
              label="Subject"
              options={["Mathematics", "Physics", "Chemistry", "Literature"]}
              placeholder="Select Subject"
            />
            <FormSelect
              label="Lesson"
              options={["Lesson 1 – Introduction", "Lesson 2 – Core Concepts", "Lesson 3 – Practice"]}
              placeholder="Select Lesson"
            />
          </div>

          <div className="grid grid-cols-3 gap-8 mb-6">
            <FormSelect
              label="Topic"
              options={["Topic 1", "Topic 2", "Topic 3"]}
              placeholder="Select Topic"
            />

            {/* Date field */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Date
              </label>
              <input
                type="date"
                className="w-full bg-[#f4f7ff] text-gray-500 text-sm rounded-xl px-3 py-2.5 outline-none cursor-pointer focus:bg-indigo-50 transition-colors"
              />
            </div>

            {/* Time field */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Time
              </label>
              <div className="relative">
                <input
                  type="time"
                  className="w-full bg-[#f4f7ff] text-gray-500 text-sm rounded-xl px-3 py-2.5 pr-8 outline-none cursor-pointer focus:bg-indigo-50 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Save Plan Button */}
          <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-bold rounded-2xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" />
            Save Plan
          </button>
        </div>

        {/* ── Right Column ── */}
        <div className="flex flex-col gap-4">
          {/* Planner Tip Card */}
          <div className="bg-[#3d3d8f] rounded-[24px] p-5 text-white relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/5" />
            <div className="absolute -bottom-6 -left-4 w-20 h-20 rounded-full bg-white/5" />

            <div className="relative z-10">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-3">
                <Lightbulb className="w-4 h-4 text-yellow-300" />
              </div>
              <h3 className="text-sm font-bold mb-2">Planner Tip</h3>
              <p className="text-[12px] text-white/75 leading-relaxed mb-4">
                Assigning digital resources to topics now will automatically
                share them with students on the session start date.
              </p>
              <button className="flex items-center gap-1.5 text-[11px] font-bold text-white/90 hover:text-white transition-colors uppercase tracking-wider">
                Learn More
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Weekly Progress */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.08)] flex-1">
            <h3 className="text-sm font-bold text-[#1e1e2d] mb-4">
              Weekly Progress
            </h3>
            <div className="flex flex-col gap-4">
              {weeklyProgress.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-gray-600 font-medium">
                      {item.label}
                    </span>
                    <span className="text-xs font-bold text-[#1e1e2d]">
                      {item.percent}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-700`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Avatar stack */}
            <div className="flex items-center gap-2 mt-5 pt-4 border-t border-gray-50">
              <div className="flex -space-x-2">
                {["bg-indigo-400", "bg-pink-400", "bg-amber-400", "bg-emerald-400"].map(
                  (bg, i) => (
                    <div
                      key={i}
                      className={`w-7 h-7 rounded-full ${bg} border-2 border-white flex items-center justify-center text-[10px] font-bold text-white`}
                    >
                      {["S", "J", "A", "R"][i]}
                    </div>
                  )
                )}
              </div>
              <p className="text-[11px] text-gray-400 leading-tight">
                4 teachers are<br />ahead of schedule
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Recent Planners ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1e1e2d]">Recent Planners</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Your most recently scheduled teaching sessions.
            </p>
          </div>
          <button className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
            View All Plans
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentPlanners.map((plan) =>
            plan.isNew ? (
              // ── New Entry Card ──
              <button
                key={plan.id}
                className="bg-white rounded-[20px] border-2 border-dashed border-indigo-200 flex flex-col items-center justify-center gap-2 py-8 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all group min-h-[148px]"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-100 group-hover:bg-indigo-200 flex items-center justify-center transition-colors">
                  <Plus className="w-5 h-5 text-indigo-600" />
                </div>
                <span className="text-sm font-semibold text-indigo-500 group-hover:text-indigo-600 transition-colors">
                  New Entry
                </span>
              </button>
            ) : (
              // ── Planner Card ──
              <div
                key={plan.id}
                className="bg-white rounded-[20px] p-4 shadow-[0_2px_12px_-3px_rgba(6,81,237,0.08)] hover:shadow-[0_4px_20px_-4px_rgba(79,70,229,0.15)] transition-all cursor-pointer group"
              >
                {/* Grade badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-2.5 py-1 rounded-full">
                    {plan.grade}
                  </span>
                  <StatusBadge status={plan.status} />
                </div>

                {/* Subject & Topic */}
                <p className="text-sm font-bold text-[#1e1e2d] leading-snug mb-1 group-hover:text-indigo-700 transition-colors">
                  {plan.subject}
                </p>
                <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                  {plan.topic}
                </p>

                {/* Date */}
                <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                  <Calendar className="w-3 h-3" />
                  {plan.date}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
