import { useState } from "react";
import { ChevronDown, Calendar, UploadCloud, Wallet, FileText } from "lucide-react";

type AccountType = 'cash' | 'bank';

export default function AddIncome() {
  const [activeAccount, setActiveAccount] = useState<AccountType>('cash');

  return (
    <div className="p-6 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[28px] font-bold text-[#1e1e2d] mb-1">Add Income</h1>
        <p className="text-gray-500 text-sm">Record new financial inflows into the institutional accounts.</p>
      </div>

      {/* Main Form Card */}
      <div className="bg-white rounded-[32px] p-8 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6 mb-6">
          {/* Row 1 */}
          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Income Head</label>
            <div className="relative">
              <select className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none appearance-none cursor-pointer">
                <option value="">Select Head</option>
                <option value="fee">Fee</option>
                <option value="donation">Donation</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Account Type</label>
            <div className="flex bg-[#f4f7ff] p-1 rounded-xl">
              <button
                onClick={() => setActiveAccount("cash")}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                  activeAccount === "cash"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Cash
              </button>
              <button
                onClick={() => setActiveAccount("bank")}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                  activeAccount === "bank"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Bank
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Account Name</label>
            <input
              type="text"
              placeholder="Main Operational A/C"
              className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none placeholder-gray-400"
            />
          </div>

          {/* Row 2 */}
          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Income From</label>
            <input
              type="text"
              placeholder="Enter source name"
              className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none placeholder-gray-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Invoice Number</label>
            <input
              type="text"
              placeholder="#INV-2024-001"
              className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none placeholder-gray-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Amount</label>
            <input
              type="text"
              placeholder="$ 0.00"
              className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none placeholder-gray-400"
            />
          </div>

          {/* Row 3 */}
          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Date</label>
            <div className="relative">
              <input
                type="text"
                placeholder="mm/dd/yyyy"
                className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none placeholder-gray-400"
              />
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800 w-4 h-4 cursor-pointer" />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Payment Mode</label>
            <div className="relative">
              <select className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-xl px-4 py-3 outline-none appearance-none cursor-pointer">
                <option value="cash">Cash</option>
                <option value="bank">Bank Transfer</option>
                <option value="card">Credit Card</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[13px] font-bold text-gray-700 mb-2">Attach Documents</label>
            <div className="relative flex items-center w-full bg-[#f4f7ff] rounded-xl px-4 py-3 cursor-pointer">
              <UploadCloud className="text-indigo-600 w-4 h-4 mr-2" />
              <span className="text-sm text-gray-500">Upload PDF or JPG...</span>
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Row 4: Description */}
        <div className="flex flex-col mb-8">
          <label className="text-[13px] font-bold text-gray-700 mb-2">Description</label>
          <textarea
            placeholder="Add relevant details about this transaction..."
            className="w-full bg-[#f4f7ff] text-gray-700 text-sm rounded-[20px] px-4 py-4 outline-none placeholder-gray-400 min-h-[120px] resize-none"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-6 pt-4">
          <button className="text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors">
            Reset
          </button>
          <button className="px-8 py-3 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-semibold rounded-full transition-colors shadow-md shadow-indigo-200">
            Save Income
          </button>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Monthly Target Card */}
        <div className="bg-white rounded-[24px] p-6 flex items-center gap-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)]">
          <div className="w-16 h-16 bg-[#f4f7ff] rounded-2xl flex items-center justify-center text-[#4f46e5]">
            <Wallet size={26} strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Monthly Target</h3>
            <div className="text-[26px] font-black text-[#1e1e2d] tracking-tight mb-2">$124,500.00</div>
            <div className="w-full bg-[#eef2ff] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#4f46e5] h-full w-[45%] rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Audit Log Card */}
        <div className="bg-[#2f2b6e] rounded-[24px] p-7 relative overflow-hidden flex flex-col justify-center shadow-md min-h-[140px]">
          <div className="relative z-10">
            <h3 className="text-[10px] font-bold text-indigo-300/80 uppercase tracking-widest mb-1.5">Need Assistance?</h3>
            <h2 className="text-lg font-bold text-white mb-2">Institutional Audit Log</h2>
            <p className="text-[13px] text-indigo-200/80 leading-snug max-w-[85%]">
              All entries are automatically logged<br/>for the end-of-year financial<br/>review.
            </p>
          </div>
          <div className="absolute -right-6 -bottom-6 text-white/5 pointer-events-none transform rotate-[-15deg]">
            <FileText size={140} strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </div>
  );
}
