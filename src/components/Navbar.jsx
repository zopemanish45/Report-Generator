import React from "react";
import { Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <div className="h-14 bg-slate-800 text-white flex items-center px-4 shadow-md justify-between">
   
      <button
        onClick={onMenuClick}
        className="p-2 rounded-md hover:bg-slate-700"
      >
        <Menu size={22} />
      </button>

      <h1 className="text-lg font-bold">ValueDX</h1>

      {/* Right Section */}
      <div className="flex items-center gap-4 text-sm">
        <span>User</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="avatar"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </div>
  );
}
