import { useState } from "react";
import { Icon } from "../../components/ui/Icon";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

export default function AttendanceReports() {
  const [open, setOpen] = useState(true);

  const reports = [
    {
      title: "Attendance Report",
      desc: "Attendance report for school attendance reports",
      icon: "assignment",
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Class Wise Report",
      desc: "Attendance report for asthetic class wise reports",
      icon: "grid_view",
      color: "bg-secondary/10 text-secondary",
    },
    {
      title: "Student Wise Report",
      desc: "Studert wise report for ashistic student wise reports",
      icon: "groups",
      color: "bg-tertiary/10 text-tertiary",
    },
    {
      title: "Teacher Attendance Report",
      desc: "Attendance report for Teacher attendance reports",
      icon: "person",
      color: "bg-tertiary/10 text-tertiary",
    },
    {
      title: "Monthly Summary",
      desc: "Analyze vital report to ui monthly summary in dally reports",
      icon: "bar_chart",
      color: "bg-tertiary/10 text-tertiary",
    },
    {
      title: "Leave Report",
      desc: "Leave report for clear of attendance reports",
      icon: "event_busy",
      color: "bg-error/10 text-error",
    },
  ];

  return (
    <div className="px-10 py-8 space-y-12">
      {/* HEADER */}
      <div>
        <h1 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">
          Attendance Reports and Analytics Hub
        </h1>
      </div>

      {/* CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
        {reports.map((item, i) => (
          <Card
            key={i}
            className="group p-6 rounded-[22px] border border-outline-variant/30 bg-white/70 backdrop-blur-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex gap-4 items-start">
              <div
                className={`p-3 rounded-xl ${item.color} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon name={item.icon} fill />
              </div>

              <div>
                <h3 className="text-[16px] font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-on-surface-variant mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </section>

      {/* FILTER */}
      <section>
        <Card className="rounded-[24px] overflow-hidden border border-outline-variant/30 bg-white/70 backdrop-blur-md">
          {/* HEADER */}
          <div
            onClick={() => setOpen(!open)}
            className="px-6 py-4 flex justify-between items-center cursor-pointer bg-gradient-to-r from-surface-container-high to-surface-container"
          >
            <h2 className="text-[16px] font-semibold">Filter Reports</h2>

            <div
              className={`transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            >
              <Icon name="expand_more" />
            </div>
          </div>

          {/* BODY */}
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              open ? "max-h-[500px] opacity-100 p-6" : "max-h-0 opacity-0 p-0"
            }`}
          >
            <div className="space-y-6">
              {/* ROW 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <Dropdown label="Class" options={["Class 1", "Class 2"]} />
                <Dropdown label="Section" options={["A", "B", "C"]} />
                <Dropdown label="Period" options={["Daily", "Weekly"]} />
              </div>

              {/* ROW 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Dropdown label="Month" options={["Jan", "Feb", "Mar"]} />
                <Dropdown label="Year" options={["2023", "2024"]} />
              </div>

              {/* ACTIONS */}
              <div className="flex gap-4 pt-2">
                <Button className="px-10 py-3 rounded-full shadow-lg hover:shadow-xl transition-all">
                  Search
                </Button>

                <Button
                  variant="surface"
                  className="px-10 py-3 rounded-full border border-primary/30 hover:bg-primary/5 transition"
                >
                  Download Blank PDF
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}

/* 🔽 REAL DROPDOWN */
function Dropdown({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(label);

  return (
    <div className="relative">
      <label className="text-[13px] font-medium text-on-surface mb-2 block">
        {label}
      </label>

      {/* Trigger */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between px-4 py-3 rounded-xl border border-outline-variant/40 bg-white cursor-pointer hover:border-primary/40 transition"
      >
        <span className="text-sm text-on-surface-variant">
          {selected}
        </span>

        <Icon name="expand_more" />
      </div>

      {/* Dropdown */}
      <div
        className={`absolute z-20 mt-2 w-full rounded-xl border border-outline-variant/30 bg-white shadow-lg overflow-hidden transition-all duration-200 ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        {options.map((opt, i) => (
          <div
            key={i}
            onClick={() => {
              setSelected(opt);
              setOpen(false);
            }}
            className="px-4 py-3 text-sm hover:bg-surface-container cursor-pointer transition"
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}