import React from "react";

function Header() {
  return (
    <header className="py-8 ">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-semibold py-6 text-center text-[#0080db]">
          Student Attendance System Project using React.js
        </h1>

        <p className="mt-2 flex flex-wrap justify-center gap-3 items-center text-sm">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1d222f] text-[#ffffff] font-medium border-slate-700/50">
            ✅ Context API
          </span>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1d222f] text-[#ffffff] font-medium border-slate-700/50">
            🔔 react-hot-toast
          </span>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1d222f] text-[#ffffff] font-medium border-slate-700/50">
            ⚛️ React.js
          </span>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1d222f] text-[#fff] font-medium border-slate-700/50">
            🎨 Tailwind CSS
          </span>
        </p>

        <p className="mt-4 text-xs text-gray-300">
          Project uses Context API for global state (students, attendance) and
          react-hot-toast for user notifications.
        </p>
      </div>
    </header>
  );
}

export default Header;
