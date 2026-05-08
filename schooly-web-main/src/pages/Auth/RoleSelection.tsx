import { useNavigate } from "react-router-dom";

const roles = [
  {
    name: "Admin",
    color: "text-indigo-600",
    bg: "bg-indigo-100",
    icon: "admin_panel_settings",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjt_s0sLkvkX5ewQZIbDFCCLbOxtRq8LDYHi68jWjqJYC5CAxLRlz677KYM5wJ_h3OTb8oa5BC8AdvhneDxXg6r4IjRBSIQjN2mCy1rrJksHzv3rr40vBEVKlYUPp3nld1zo2GbsFUdzcen475jMYgMZx36NHPBju10c61j1wmTJ69yw1MhME2Yx-aM0bDHR-cplm2LnFXYuFTsFd4EBygAjkSnuTc0LTa2rzTC5JpIvFo_sg8phjHvPqIeOreQc0mc2cIZQyxqGN0"
  },
  {
    name: "Teacher",
    color: "text-teal-500",
    bg: "bg-teal-100",
    icon: "school",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwqkYJNafOuaXMATy-jZsA78Q9BE2uLbGsYysaYyNjX-GR3k3ntmCHHYm-8lzCn_FOfPTPJtS7B8xQ0PMmGbUD7VZWOj_l22tUajDCIcgwnu4T-BN2nt26glZS-8PTg-MqM4rtm6zKXPkk8v31u5LpFBfWwkESM0SOiriE-KXLrwb2LNAyWTBfvfy-ov5jnUExbeC7EY9mnzIk0r682aHx9lxBo9UNO5MHQ5A4csKGdBGbPaNn7Y7GQukun6MoSZNiE70GL3lb-nkx"
  },
  {
    name: "Student",
    color: "text-amber-500",
    bg: "bg-amber-100",
    icon: "person",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCq86gC_9e0cKnKpW5fHmm7tRr8OKoJbRKkK2CRhZUW3S0rSTtk3QHL_h3dv6zcL_iMFNSlSAYTTSaVkGh8o4qUvPBVoLy-PBYz0t9RUAl7VgqjYYviybyuAIWxQH0dLvQbFnhfi_lSxyILz16XV9Lyinztx3f0MMikFBReunfc90cg9SiO1190U_lq3RRGGlvE0S31TYeAeT1kUHEuXamWO1wikZUECW2Tsr-XH39iUjAr1pCXNYYxbraViowxDmV1cgaMSXeOCcSP"
  },
  {
    name: "Parent",
    color: "text-rose-500",
    bg: "bg-rose-100",
    icon: "family_history",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDy3zk1mU6di9CjOKMCAS1Jl29vPUY2JuQK7etyKoK9gtJwrjNYiE5yUTAhe2KRgGUYUx5TqMEublb3VlchiCY3P4jAK9krpOYBNUUPsbFqmhu4NL9NJ2WpkOpOaCfPh2V0BY2CPZTUONUY9gajRWROZSxft-mhzqJwJBLMjiHTq9ZAAs3YVa08EVroUg18HporaCOzM0b2yevB7h-SiBami3BGhrBuwLmhWqOJ8cHvmkP-L4Rk5uCMxrZ1iJVm5Z8yzjPipYwoc3BZ"
  }
];

const RoleSelection = () => {
  const navigate = useNavigate();

  const handleSelect = (role: string) => {
    // 👉 role ko store kar sakte ho (future use)
    localStorage.setItem("role", role);

    // 👉 login page open
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-extrabold text-primary">
          EduFlow ERP
        </h1>

        <div className="flex gap-4">
          <span className="material-symbols-outlined cursor-pointer">
            help
          </span>
          <span className="material-symbols-outlined cursor-pointer">
            settings
          </span>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-grow flex items-center justify-center px-4 py-10">
        <div className="text-center w-full max-w-6xl">

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Who's logging in today?
          </h1>

          <p className="text-on-surface-variant mb-12">
            Select your profile to continue to Scholar Slate.
          </p>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            {roles.map((role, index) => (
              <div
                key={index}
                onClick={() => handleSelect(role.name)}
                className={`group cursor-pointer flex flex-col items-center transition ${role.color}`}
              >
                <div className={`relative w-full max-w-[160px] aspect-square mb-4 rounded-xl overflow-hidden flex items-center justify-center ${role.bg}`}>
                  
                  <img
                    src={role.img}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
                  />

                  <span className="material-symbols-outlined text-5xl">
                    {role.icon}
                  </span>
                </div>

                <span className="text-lg font-semibold group-hover:scale-105 transition">
                  {role.name}
                </span>
              </div>
            ))}

          </div>

          {/* BUTTON */}
          <div className="mt-16">
            <button className="px-6 py-2 border border-outline-variant rounded-lg text-sm hover:border-primary transition">
              Manage Profiles
            </button>
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-outline py-6">
        © 2024 EduFlow Systems • Privacy • Terms • Support
      </footer>
    </div>
  );
};

export default RoleSelection;