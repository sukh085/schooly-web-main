import { useState, useRef, useEffect } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";

export default function DemandNotice() {
  const [selectedClass, setSelectedClass] = useState(
    "Grade 10 - Senior Secondary",
  );
  const [section, setSection] = useState("A");
  const [noticeType, setNoticeType] = useState("urgent");

  return (
    <div className="px-10 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* LEFT PANEL */}
      <div className="space-y-6">
        <div>
          <h2 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">
            Notice Configuration
          </h2>
          <p className="text-sm text-on-surface-variant">
            Define parameters for student fee demand notices
          </p>
        </div>

        <Card className="p-6 rounded-[24px] space-y-6">
          {/* ✅ UPDATED CLASS DROPDOWN */}
          <div className="relative z-20">
            <label className="text-[11px] font-bold tracking-wide text-on-surface-variant mb-2 block">
              SELECT CLASS
            </label>

            <ClassDropdown
              value={selectedClass}
              onChange={setSelectedClass}
              options={[
                "Grade 8 - Middle School",
                "Grade 9 - Secondary",
                "Grade 10 - Senior Secondary",
                "Grade 11 - Science",
                "Grade 12 - Commerce",
              ]}
            />
          </div>

          {/* SECTION */}
          <div>
            <label className="text-[11px] font-bold tracking-wide text-on-surface-variant mb-3 block">
              SECTION
            </label>

            <div className="flex gap-3">
              {["A", "B", "C"].map((sec) => {
                const active = section === sec;

                return (
                  <button
                    key={sec}
                    onClick={() => setSection(sec)}
                    className={`
                      px-5 py-2.5 rounded-full text-sm
                      transition-all duration-200
                      ${
                        active
                          ? `
                            border-2 border-primary
                            text-primary
                            bg-primary/5
                            ring-2 ring-primary/60
                            font-semibold
                          `
                          : `
                            border border-outline-variant/40
                            text-on-surface-variant
                            bg-surface
                            hover:bg-surface-container
                            font-medium
                          `
                      }
                    `}
                  >
                    Section {sec}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 h-[1px] bg-outline-variant/30" />
          </div>

          {/* NOTICE TYPE */}
         <div>
  <label className="text-xs mb-3 block">NOTICE TYPE</label>

  <div className="space-y-4">
    {[
      {
        key: "urgent",
        title: "Urgent Reminder",
        desc: "Includes overdue warnings and final deadlines",
        icon: "priority_high",
      },
      {
        key: "standard",
        title: "Standard Notice",
        desc: "Monthly recurring fee statement",
        icon: "description",
      },
      {
        key: "bilingual",
        title: "Bilingual (EN/ES)",
        desc: "Multi-language support",
        icon: "translate",
      },
    ].map((item) => {
      const active = noticeType === item.key;

      return (
        <div
          key={item.key}
          onClick={() => setNoticeType(item.key)}
          className={`
            p-5 rounded-[18px] cursor-pointer
            flex justify-between items-center
            transition-all duration-200

            ${
              active
                ? `
                  border border-primary/40
                  bg-primary/5
                  shadow-[0_0_0_2px_rgba(79,70,229,0.15)]
                `
                : `
                  border border-outline-variant/30
                  hover:bg-surface-container
                `
            }
          `}
        >
          {/* LEFT */}
          <div className="flex items-center gap-4">
            
            {/* PERFECT RADIO */}
            <div
              className={`
                w-5 h-5 rounded-full flex items-center justify-center
                border transition-all

                ${
                  active
                    ? "border-primary"
                    : "border-outline-variant"
                }
              `}
            >
              {active && (
                <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
              )}
            </div>

            {/* TEXT */}
            <div>
              <div className="font-semibold text-[15px]">
                {item.title}
              </div>
              <div className="text-sm text-primary/70">
                {item.desc}
              </div>
            </div>
          </div>

          {/* RIGHT ICON */}
          <Icon
            name={item.icon}
            className={`text-xl ${
              active ? "text-primary" : "text-on-surface-variant"
            }`}
          />
        </div>
      );
    })}
  </div>
</div>

          {/* ACTION */}
          <Button className="w-full rounded-full py-4 text-base flex items-center justify-center gap-2">
            <Icon name="send" />
            Send Notice
          </Button>

          {/* CHANNELS */}
          <div className="flex gap-4">
            <button className="flex-1 py-3 rounded-full border hover:bg-surface-container flex items-center justify-center gap-2">
              <Icon name="smartphone" />
              Student App
            </button>

            <button className="flex-1 py-3 rounded-full border hover:bg-surface-container flex items-center justify-center gap-2">
              <Icon name="chat" />
              Parent Mobile
            </button>
          </div>
        </Card>
      </div>

      {/* RIGHT PANEL SAME AS BEFORE (UNCHANGED) */}
         {/* RIGHT PANEL (PREVIEW) */}
      <div className="space-y-6">
        <div>
          <h2 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">Document Preview</h2>
          <p className="text-sm text-on-surface-variant">
            Dynamic rendering of the final notice
          </p>
        </div>
<Card className="p-6 rounded-[24px] space-y-6 bg-white/80 backdrop-blur-md">

  {/* HEADER */}
  <div className="flex justify-between items-start">
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold">
        SS
      </div>

      <div>
        <h3 className="font-bold text-lg leading-tight">
          SCHOLAR SLATE<br />ACADEMY
        </h3>
        <p className="text-xs text-on-surface-variant mt-1">
          123 Excellence Drive, Academic District
        </p>
        <p className="text-xs text-primary mt-1">
          www.scholarslate.edu | +1 (555) 012-3456
        </p>
      </div>
    </div>

    <div className="text-right space-y-2">
      <span className="px-3 py-1 text-[10px] rounded-full bg-error/10 text-error font-semibold tracking-wide">
        URGENT DEMAND
      </span>
      <div className="text-xs text-on-surface-variant">
        Notice ID: #DN-2023-1092
      </div>
      <div className="text-xs text-on-surface-variant">
        Date: October 24, 2023
      </div>
    </div>
  </div>

  {/* DIVIDER */}
  <div className="h-[3px]  bg-primary/80 rounded-full" />

  {/* STUDENT + GUARDIAN */}
  <div className="flex justify-between text-sm">
    <div>
      <p className="text-[10px] uppercase tracking-wide text-on-surface-variant mb-1">
        Notice For
      </p>
      <p className="font-semibold">Ethan Alexander James</p>
      <p className="text-xs text-on-surface-variant">
        ID: SS-2023-0442 | Grade 10-{section}
      </p>
    </div>

    <div className="text-right">
      <p className="text-[10px] uppercase tracking-wide text-on-surface-variant mb-1">
        Guardian
      </p>
      <p className="font-semibold">Mr. Robert James</p>
      <p className="text-xs text-on-surface-variant">
        +1 (555) 099-8877
      </p>
    </div>
  </div>

  {/* SUBJECT */}
<div>
  <p className="font-bold text-on-surface inline-block relative pb-1">
    Subject: Final Notice for Outstanding Fees - Quarter 3

    {/* Thick underline */}
    <span className="absolute left-0 bottom-0 w-full h-[5px] bg-primary/40 rounded-full"></span>
  </p>
</div>

  {/* BODY */}
  <p className="text-sm leading-relaxed text-on-surface-variant">
    Dear Parent/Guardian, This is a formal notice that the tuition fees
    for the third quarter remain unpaid. Despite previous reminders,
    an outstanding balance of <span className="font-semibold text-on-surface">$1,450.00</span> is due.
  </p>

  {/* TABLE HEADER */}
  <div className="flex justify-between text-xs font-semibold text-on-surface-variant pt-4">
    <span>DESCRIPTION</span>
    <span>AMOUNT</span>
  </div>

  {/* ROWS */}
  <div className="space-y-3 text-sm">
    <div className="flex justify-between py-2 border-b border-outline-variant/20">
      <span>Tuition Fee (Q3)</span>
      <span>$1,200.00</span>
    </div>

    <div className="flex justify-between py-2 border-b border-outline-variant/20">
      <span>Laboratory & Equipment Charges</span>
      <span>$150.00</span>
    </div>

    <div className="flex justify-between py-2 border-b border-outline-variant/20 text-error">
      <span>Late Payment Penalty</span>
      <span>$100.00</span>
    </div>
  </div>

  {/* TOTAL */}
  <div className="flex justify-between pt-4 font-bold text-primary text-base">
    <span>Total Outstanding Amount</span>
    <span>$1,450.00</span>
  </div>

</Card>
      </div>
    </div>
  );
}


/* ✅ CUSTOM DROPDOWN */
function ClassDropdown({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (val: string) => void;
  options: string[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: any) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* BOX */}
      <div
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-5 py-3.5 rounded-full 
        bg-surface border border-outline-variant/40
        text-sm font-medium cursor-pointer
        shadow-sm hover:border-primary/40 transition-all"
      >
        <span>{value}</span>

        <Icon
          name="expand_more"
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* LIST */}
      <div
        className={`absolute left-0 w-full mt-2 bg-white rounded-xl border border-outline-variant/30 shadow-lg z-50 overflow-hidden
        transition-all duration-200
        ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        {options.map((opt, i) => (
          <div
            key={i}
            onClick={() => {
              onChange(opt);
              setOpen(false);
            }}
            className={`px-4 py-3 text-sm cursor-pointer
              ${
                value === opt
                  ? "bg-primary/10 text-primary font-semibold"
                  : "hover:bg-surface-container"
              }`}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}
