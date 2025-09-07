import { useEffect, useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>

      <div className="flex items-center justify-between bg-white dark:bg-gray-800 shadow p-4 rounded-xl">
        <span className="text-gray-700 dark:text-gray-200">🌙 Dark Mode</span>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded-lg text-white transition ${
            darkMode ? "bg-yellow-500" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {darkMode ? "Disable" : "Enable"}
        </button>
      </div>

      <p className="text-gray-600 dark:text-gray-400">
        Your theme preference will be remembered even after reload.
      </p>
    </div>
  );
}
