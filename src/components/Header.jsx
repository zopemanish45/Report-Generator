import React from "react";
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="relative">
            <input className="pl-10 pr-4 py-2 rounded-lg border w-80 bg-gray-50"
                   placeholder="Search..." />
            <div className="absolute left-3 top-2 text-gray-400"><Search size={16} /></div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">Admin</div>
          <div className="w-10 h-10 rounded-full overflow-hidden border">
            <img src="https://i.pravatar.cc/100" alt="avatar" />
          </div>
        </div>
      </div>
    </header>
  );
}
