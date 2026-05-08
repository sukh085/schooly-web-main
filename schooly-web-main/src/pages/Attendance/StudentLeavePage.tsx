import React, { useState } from "react";
import { Icon } from "../../components/ui/Icon";

export default function StudentLeavePage() {
  const [activeTab, setActiveTab] = useState("All");

  const data = [
    {
      name: "Alexander Mitchell",
      img: "https://i.pravatar.cc/40?img=12",
      class: "10-A",
      apply: "2023-10-24",
      days: 2,
      from: "2023-10-25",
      to: "2023-10-26",
      status: "Pending",
      reply: "Waiting for approval",
      desc: "Family function",
    },
    {
      name: "Beatrix Weaver",
      img: "https://i.pravatar.cc/40?img=22",
      class: "10-A",
      apply: "2023-10-22",
      days: 1,
      from: "2023-10-23",
      to: "",
      status: "Approved",
      reply: "Approved by HOD",
      desc: "Medical appointment",
    },
    {
      name: "Caleb Porter",
      img: "https://i.pravatar.cc/40?img=32",
      class: "10-A",
      apply: "2023-10-20",
      days: 3,
      from: "2023-10-21",
      to: "2023-10-23",
      status: "Rejected",
      reply: "Insufficient notice",
      desc: "Personal reason",
    },
  ];

  // 🔥 FILTER LOGIC
  const filteredData =
    activeTab === "All"
      ? data
      : data.filter((item) => item.status === activeTab);

  const badgeStyle = (status: string) => {
    if (status === "Pending") return "bg-yellow-300/70 text-yellow-900";
    if (status === "Approved") return "bg-green-300/70 text-green-900";
    return "bg-red-400 text-white";
  };

  return (
    <div className="p-6 bg-[#f6f7fb] min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-[32px] leading-tight font-extrabold tracking-tight text-on-surface">
          Student Leave List
        </h1>

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow-md text-sm font-medium transition-all duration-300 hover:scale-105">
          Add Leave
        </button>
      </div>

      {/* 🔥 TABS */}
      <div className="flex gap-3 mb-5">
        {["All", "Pending", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300
            ${
              activeTab === tab
                ? "bg-blue-100 text-blue-600 scale-105 shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-95"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 🔥 TABLE */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
        {/* HEADER */}
        <div className="grid grid-cols-9 bg-blue-50 text-gray-600 text-sm font-semibold px-6 py-3">
          <div>Name</div>
          <div>Class</div>
          <div>Apply Date</div>
          <div>No. of Days</div>
          <div>Leave Date</div>
          <div>Status</div>
          <div>Reply</div>
          <div>Description</div>
          <div className="text-right">Action</div>
        </div>

        {/* 🔥 ROWS with smooth fade */}
        <div className="transition-all duration-500 ease-in-out">
          {filteredData.length > 0 ? (
            filteredData.map((item, i) => (
              <div
                key={i}
                className={`grid grid-cols-9 items-center px-6 py-4 text-sm transition-all duration-300
                ${i !== filteredData.length - 1 ? "border-b border-gray-100" : ""}
                hover:bg-gray-50`}
              >
                {/* NAME */}
                <div className="flex items-center gap-3">
                  <img src={item.img} className="w-10 h-10 rounded-full" />
                  <span className="font-medium text-gray-800">{item.name}</span>
                </div>

                <div>{item.class}</div>
                <div>{item.apply}</div>
                <div>{item.days}</div>

                {/* DATE */}
                <div className="text-xs leading-tight">
                  {item.from}
                  {item.to && (
                    <>
                      <br /> to {item.to}
                    </>
                  )}
                </div>

                {/* STATUS */}
                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 ${badgeStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="text-gray-500 text-xs">{item.reply}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>

                {/* ACTION */}
                <div className="flex justify-end">
                  <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-300 hover:scale-110 shadow-sm">
                    <Icon name="expand_more" className="text-gray-500 text-lg" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-gray-400 text-sm">
              No records found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
