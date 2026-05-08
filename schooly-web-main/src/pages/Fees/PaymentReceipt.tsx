import { useState, useRef, useEffect } from "react";
import { Icon } from "../../components/ui/Icon";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

const ITEMS_PER_PAGE = 4;

export default function PaymentReceipt() {
  const [filters, setFilters] = useState({
    name: "",
    class: "All Classes",
    section: "All",
    roll: "",
  });

  const [page, setPage] = useState(1);

  // 🔥 Extended data for pagination demo
  const [data] = useState(
    Array.from({ length: 28 }, (_, i) => ({
      name: ["Arjun Mehta", "Sara Khan", "Ryan Jackson", "Lily Chen"][i % 4],
      id: `SS-2024-${1000 + i}`,
      class: `${(i % 12) + 1} - ${["A", "B", "C", "D"][i % 4]}`,
      date: "Oct 22, 2023",
      time: "10:05 AM",
      amount: `$${800 + i * 10}.00`,
      mode: ["Cash", "Online UPI", "Cheque", "Net Banking"][i % 4],
      color: "bg-primary/10 text-primary",
      initials: ["AM", "SK", "RJ", "LC"][i % 4],
    }))
  );

  const handleChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1); // reset page on filter
  };

  // 🔥 FILTER LOGIC
  const filteredData = data.filter((item) => {
    const matchName = item.name
      .toLowerCase()
      .includes(filters.name.toLowerCase());

    const matchClass =
      filters.class === "All Classes" ||
      item.class.startsWith(filters.class);

    const matchSection =
      filters.section === "All" ||
      item.class.endsWith(filters.section);

    const matchRoll =
      filters.roll === "" || item.id.includes(filters.roll);

    return matchName && matchClass && matchSection && matchRoll;
  });

  // 🔥 PAGINATION LOGIC
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = filteredData.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="px-10 py-8 space-y-10">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">Payment Receipt</h1>
          <p className="text-sm text-on-surface-variant">
            Search and manage student transaction records.
          </p>
        </div>
      </div>

      {/* FILTER BAR */}
      <Card className="relative z-50 p-6 flex flex-wrap gap-4 items-center rounded-[20px] bg-white/70 backdrop-blur-md">
        {/* Name */}
        <div className="flex-1 min-w-[220px]">
          <label className="text-xs mb-2 block">Student Name</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl border bg-white">
            <Icon name="person" />
            <input
              value={filters.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full bg-transparent outline-none text-sm"
            />
          </div>
        </div>

        {/* Class */}
        <Dropdown
          label="Class"
          value={filters.class}
          onChange={(val: string) => handleChange("class", val)}
          options={["All Classes", ...Array.from({ length: 12 }, (_, i) => `${i + 1}`)]}
        />

        {/* Section */}
        <Dropdown
          label="Section"
          value={filters.section}
          onChange={(val: string) => handleChange("section", val)}
          options={["All", "A", "B", "C", "D"]}
        />

        {/* Roll */}
        <div className="w-[160px]">
          <label className="text-xs mb-2 block">Roll Number</label>
          <input
            value={filters.roll}
            onChange={(e) => handleChange("roll", e.target.value)}
            placeholder="Roll #"
            className="w-full px-4 py-3 rounded-xl border bg-white text-sm outline-none"
          />
        </div>
      </Card>

      {/* TABLE */}
      <Card className="rounded-[22px] overflow-hidden bg-white/70 backdrop-blur-md">
        {/* HEADER */}
        <div className="grid grid-cols-6 px-6 py-4 text-xs font-semibold text-on-surface-variant">
          <span>STUDENT NAME</span>
          <span>CLASS/SECTION</span>
          <span>PAYMENT DATE</span>
          <span>AMOUNT</span>
          <span>MODE</span>
          <span>ACTIONS</span>
        </div>

        {/* ROWS */}
        <div className="px-4 pb-4 space-y-2">
          {paginatedData.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-6 items-center px-4 py-4 rounded-xl hover:bg-surface-container transition"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.color}`}>
                  {item.initials}
                </div>
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-xs text-on-surface-variant">
                    ID: {item.id}
                  </div>
                </div>
              </div>

              <div>
                <span className="px-3 py-1 text-xs rounded-full bg-surface-container">
                  {item.class}
                </span>
              </div>

              <div>
                <div>{item.date}</div>
                <div className="text-xs text-on-surface-variant">
                  {item.time}
                </div>
              </div>

              <div className="font-semibold">{item.amount}</div>

              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                {item.mode}
              </div>

              <div className="flex gap-3 text-primary">
                <Icon name="visibility" />
                <Icon name="download" />
                <Icon name="print" />
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center px-6 py-4">
          <span className="text-xs text-on-surface-variant">
            Showing {(page - 1) * ITEMS_PER_PAGE + 1} to{" "}
            {Math.min(page * ITEMS_PER_PAGE, filteredData.length)} of{" "}
            {filteredData.length}
          </span>

          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
              <Icon name="chevron_left" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-full ${
                  page === p ? "bg-primary text-white" : ""
                }`}
              >
                {p}
              </button>
            ))}

            <button onClick={() => setPage((p) => Math.min(p + 1, totalPages))}>
              <Icon name="chevron_right" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* DROPDOWN (same UI, better UX) */
function Dropdown({ label, options, value, onChange }: any) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: any) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative min-w-[160px]">
      <label className="text-xs mb-2 block">{label}</label>

      <div
        onClick={() => setOpen(!open)}
        className="flex justify-between px-4 py-3 border rounded-xl bg-white cursor-pointer"
      >
        <span className="text-sm">{value}</span>
        <Icon name="expand_more" />
      </div>

      <div
        className={`absolute w-full bg-white rounded-xl shadow-lg mt-2 transition ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {options.map((opt: string) => (
          <div
            key={opt}
            onClick={() => {
              onChange(opt);
              setOpen(false);
            }}
            className={`px-4 py-2 hover:bg-surface-container ${
              value === opt ? "text-primary font-medium" : ""
            }`}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}