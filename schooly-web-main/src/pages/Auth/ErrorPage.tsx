import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-3 bg-white border-b shadow-sm">
        <h1 className="text-blue-700 font-bold text-lg">EduCore ERP</h1>

        <div className="flex gap-4 text-gray-600">
          <span className="material-symbols-outlined cursor-pointer">help</span>
          <span className="material-symbols-outlined cursor-pointer">language</span>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-grow p-6">

        <div className="max-w-7xl mx-auto">

          {/* TOP GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* LEFT CARD */}
            <div className="bg-white rounded-xl shadow p-8 flex flex-col justify-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-lg mb-6">
                <span className="material-symbols-outlined">school</span>
              </div>

              <h1 className="text-2xl font-bold mb-4">
                No Schools Found
              </h1>

              <p className="text-gray-500 mb-6 leading-relaxed">
                We couldn't find any institutions matching your login credentials.
                This typically happens if your account hasn't been provisioned
                yet or the tenant ID is incorrect.
              </p>

              <div className="flex flex-col gap-3">

                {/* SEARCH AGAIN */}
                <button
                  onClick={() => navigate("/select-school")}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">search</span>
                  Search Again
                </button>

                {/* CONTACT */}
                <button className="bg-gray-100 hover:bg-gray-200 py-3 rounded-lg flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">support_agent</span>
                  Contact Admin
                </button>

                {/* BACK BUTTON */}
                <button
                  onClick={() => navigate("/select-school")}
                  className="border py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  Back
                </button>

              </div>
            </div>

            {/* CENTER IMAGE */}
            <div className="bg-white rounded-xl shadow overflow-hidden flex items-center justify-center">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8My8x1KsvCzxtGiGUuPfgaRl-oPOA9Wt7N20mO2UMzUsc9YZpO6srJ7RG8LRRGsgCSReCnby0s_FdjJLizSHj_5okPtCgxn5wtEzfs5LrixnGF38hwZ5RhojTj_MByGl2LsS1JBZSS9e8YR852UgLRwf3jcq3k8ts_jAb_982M6CXaSf8U9KmiSph0tKiQ70POiwur7YN5hp3eiVI_AbapGLtfuxoQ7STAGPi4DvK52dopLhGFQ7X6uWL9iIR_mFIZZZyEnWEhiC_"
                className="w-full h-full object-cover"
              />
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-col gap-6">

              {/* NETWORK ERROR */}
              <div className="bg-white rounded-xl border border-red-200 p-6 shadow-sm">
                <div className="flex gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 text-red-600 flex items-center justify-center rounded-full">
                    <span className="material-symbols-outlined">wifi_off</span>
                  </div>

                  <div>
                    <h3 className="font-semibold">Network Connection Error</h3>
                    <p className="text-sm text-gray-500">
                      Unable to reach EduCore servers. Please check your internet connection.
                    </p>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-md px-3 py-2 text-xs font-mono mb-4">
                  ERR_CONNECTION_TIMED_OUT
                </div>

                <button
                  onClick={() => window.location.reload()}
                  className="w-full border py-2 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50"
                >
                  <span className="material-symbols-outlined text-sm">refresh</span>
                  Retry Connection
                </button>
              </div>

              {/* HELP CARD */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-xl p-6 shadow-lg">
                <h3 className="font-semibold text-lg mb-2">
                  Need Immediate Help?
                </h3>

                <p className="text-sm text-blue-100 mb-4">
                  Our support team is available 24/7 for system administrators.
                </p>

                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined">call</span>
                    +1 (800) EDU-HELP
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined">mail</span>
                    sysops@educore.io
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* BOTTOM TIERS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            <div className="bg-white rounded-lg p-5 flex items-center gap-4 border">
              <span className="material-symbols-outlined text-gray-400">
                verified_user
              </span>
              <div>
                <p className="text-xs text-gray-500">TIER 1</p>
                <p className="font-semibold text-sm">Basic User Access</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-5 flex items-center gap-4 border border-blue-200">
              <span className="material-symbols-outlined text-blue-600">
                settings_account_box
              </span>
              <div>
                <p className="text-xs text-blue-600">TIER 2</p>
                <p className="font-semibold text-sm">Staff & Educators</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 flex items-center gap-4 border">
              <span className="material-symbols-outlined text-gray-400">
                admin_panel_settings
              </span>
              <div>
                <p className="text-xs text-gray-500">TIER 3</p>
                <p className="font-semibold text-sm">Global Admin</p>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-500 py-4 border-t">
        © 2024 EduCore Multi-Tenant Systems • Privacy • Terms • Support
      </footer>
    </div>
  );
};

export default ErrorPage;