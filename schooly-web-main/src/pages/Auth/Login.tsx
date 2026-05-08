import { useState } from "react";
import { useNavigate } from "react-router-dom";
import illustration from "../../assets/login-illustration.svg";

const Login = () => {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    const cleanPhone = phone.trim();

    if (!cleanPhone) {
      setError("Phone number is required");
      return;
    }

    if (!/^\d{10}$/.test(cleanPhone)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    setError("");

    console.log("Phone:", cleanPhone);
    console.log("Remember:", remember);

    navigate("/otp");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4 relative">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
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
        
        {/* LEFT SIDE */}
        <div className="bg-primary text-white p-10 flex flex-col justify-between relative overflow-hidden">
          
          <div className="z-10">
            <h1 className="w-full text-center text-3xl font-headline font-bold mb-4">
              Scholar slate
            </h1>

            <p className="text-sm text-on-primary-container leading-relaxed absolute right-2 w-[35%]">
              A unified platform designed for modern educational management and
              academic excellence. Streamline school operations, enhance
              communication, and empower students, teachers, and administrators.
            </p>
          </div>

          <img
            src={illustration}
            alt="illustration"
            className="absolute bottom-0 left-0 w-[55%] max-w-[320px] object-contain"
          />

          <div className="z-10 mt-6 text-xs text-on-primary-container absolute bottom-10 right-2">
            Trusted by 5,000+ institutions globally
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto">
            
            <p className="text-xs text-outline mb-1 uppercase tracking-wide">
              Enterprise Portal
            </p>

            <h2 className="text-2xl font-bold mb-2">Welcome!</h2>

            <p className="text-sm text-on-surface-variant mb-6">
              Sign in using your phone number.
            </p>

            {/* Phone Input */}
            <div className="mb-2">
              <label className="text-sm mb-1 block">Phone Number</label>

              <input
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => {
                  const value = e.target.value;

                  if (/^\d*$/.test(value) && value.length <= 10) {
                    setPhone(value);
                    setError("");
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleLogin(); // ✅ ENTER key support
                  }
                }}
                placeholder="Enter 10 digit number"
                className={`w-full px-4 py-2 rounded-lg border ${
                  error
                    ? "border-red-500 focus:ring-red-500"
                    : "border-outline-variant focus:ring-primary"
                } focus:outline-none focus:ring-2`}
              />

              {/* ✅ Error Message */}
              {error && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    error
                  </span>
                  {error}
                </p>
              )}
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="accent-primary"
              />
              <span className="text-sm text-on-surface-variant">
                Keep me logged in for 30 days
              </span>
            </div>

            {/* Button */}
            <button
              onClick={handleLogin}
              className="w-full bg-primary text-white py-2.5 rounded-lg font-medium hover:bg-primary-container transition"
            >
              Send OTP →
            </button>

            {/* Footer */}
            <p className="text-xs text-center mt-6 text-outline">
              Don’t have an account?{" "}
              <span className="text-primary cursor-pointer">
                Contact Administrator
              </span>
            </p>

            {/* Icons */}
            <div className="flex justify-center gap-4 mt-6">
              <span className="material-symbols-outlined cursor-pointer">
                language
              </span>
              <span className="material-symbols-outlined cursor-pointer">
                help
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-4 text-xs text-outline text-center w-full ">
        © 2024 EduCore Multi-Tenant Systems. All rights reserved.
      </div>
    </div>
  );
};

export default Login;