import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Otp = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState(""); // ✅ error state

  const navigate = useNavigate();

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    setError(""); // clear error

    // auto focus next
    if (value && index < 3) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  const handleSubmit = () => {
    const finalOtp = otp.join("");

    if (finalOtp.length < 4) {
      setError("Please enter complete OTP"); // ✅ no alert
      return;
    }

    console.log("OTP:", finalOtp);

    // ✅ redirect
    navigate("/select-school");
  };

  // ✅ Enter press
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-3 bg-white shadow-sm border-b border-outline-variant">
        <span className="text-xl font-bold text-primary">
          EduCore ERP
        </span>

        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined cursor-pointer">
            help
          </span>
          <span className="material-symbols-outlined cursor-pointer">
            language
          </span>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-grow flex items-center justify-center pt-20 pb-10 px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-outline-variant overflow-hidden">
          
          {/* Top Gradient */}
          <div className="h-2 bg-gradient-to-r from-primary via-primary-container to-secondary"></div>

          <div className="p-8">
            
            {/* ICON */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">
                  shield_person
                </span>
              </div>
            </div>

            {/* TEXT */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold mb-2">
                Two-Step Verification
              </h1>
              <p className="text-sm text-on-surface-variant">
                We've sent a 4-digit verification code to <br />
                <span className="font-semibold text-on-surface">
                  +91 •••• 982
                </span>
              </p>
            </div>

            {/* OTP INPUT */}
            <div className="flex justify-center gap-3 mb-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={handleKeyDown} // ✅ enter support
                  className={`w-14 h-16 text-center text-2xl font-bold border-2 rounded-lg outline-none
                    ${error ? "border-red-500" : "border-outline-variant focus:border-primary"}`}
                />
              ))}
            </div>

            {/* ✅ ERROR MESSAGE */}
            {error && (
              <p className="text-red-500 text-sm text-center mb-4">
                {error}
              </p>
            )}

            {/* BUTTON */}
            <button
              onClick={handleSubmit}
              className="w-full py-3 bg-primary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary-container transition mb-6"
            >
              Verify & Proceed
              <span className="material-symbols-outlined">
                arrow_forward
              </span>
            </button>

            {/* RESEND */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-on-surface-variant">
                Didn't receive the code?
              </span>

              <div className="flex items-center gap-2">
                <button className="text-sm font-semibold text-primary">
                  Resend OTP
                </button>

                <span className="text-outline">|</span>

                <span className="text-xs flex items-center gap-1 text-outline">
                  <span className="material-symbols-outlined text-sm">
                    timer
                  </span>
                  00:54
                </span>
              </div>
            </div>
          </div>

          {/* FOOTER TIP */}
          <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex gap-2">
            <span className="material-symbols-outlined text-primary">
              info
            </span>
            <p className="text-xs text-on-surface-variant italic">
              Security Tip: Ensure your primary phone number is updated.
            </p>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-outline py-4">
        © 2024 EduCore Systems • Privacy Policy • Terms • Support
      </footer>
    </div>
  );
};

export default Otp;