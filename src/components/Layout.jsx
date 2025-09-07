// // import React, { useState, useEffect } from "react";
// // import { Link, Outlet, useLocation } from "react-router-dom";
// // import {
// //   LayoutDashboard,
// //   FileText,
// //   Settings,
// //   Bell,
// //   Search,
// //   Moon,
// //   Sun,
// //   ChevronLeft,
// //   ChevronRight,
// // } from "lucide-react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { useNotifications } from "../context/NotificationContext";

// // export default function Layout() {
// //   const location = useLocation();
// //   const [darkMode, setDarkMode] = useState(false);
// //   const [collapsed, setCollapsed] = useState(false);
// //   const [showDropdown, setShowDropdown] = useState(false);

// //   // ✅ Notification Context
// //   const { notifications, clearNotifications } = useNotifications();
// //   const unreadCount = notifications.length;

// //   // Sync dark mode
// //   useEffect(() => {
// //     if (darkMode) document.documentElement.classList.add("dark");
// //     else document.documentElement.classList.remove("dark");
// //   }, [darkMode]);

// //   const menuItems = [
// //     { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
// //     { name: "Reports", path: "/reports", icon: <FileText size={18} /> },
// //     { name: "Settings", path: "/settings", icon: <Settings size={18} /> },
// //   ];

// //   return (
// //     <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
// //       {/* Sidebar */}
// //       <motion.aside
// //         animate={{ width: collapsed ? 80 : 260 }}
// //         transition={{ duration: 0.3, ease: "easeInOut" }}
// //         className="bg-white dark:bg-gray-800 shadow-md flex flex-col"
// //       >
// //         {/* Header */}
// //         <div className="flex items-center justify-between p-4">
// //           {!collapsed && (
// //             <motion.span
// //               initial={{ opacity: 0, x: -10 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               exit={{ opacity: 0 }}
// //               className="text-2xl font-bold text-blue-600 dark:text-blue-400"
// //             >
// //               📊 Reports
// //             </motion.span>
// //           )}
// //           <button
// //             onClick={() => setCollapsed(!collapsed)}
// //             className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
// //           >
// //             {collapsed ? (
// //               <ChevronRight size={20} className="text-gray-600 dark:text-gray-300" />
// //             ) : (
// //               <ChevronLeft size={20} className="text-gray-600 dark:text-gray-300" />
// //             )}
// //           </button>
// //         </div>

// //         {/* Menu */}
// //         <nav className="flex-1 mt-2">
// //           {menuItems.map((item) => {
// //             const active = location.pathname === item.path;
// //             return (
// //               <Link
// //                 key={item.path}
// //                 to={item.path}
// //                 className={`flex items-center gap-3 px-4 py-2 rounded-md mx-2 my-1 transition ${
// //                   active
// //                     ? "bg-blue-500 text-white"
// //                     : "text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
// //                 }`}
// //               >
// //                 {item.icon}
// //                 <AnimatePresence>
// //                   {!collapsed && (
// //                     <motion.span
// //                       initial={{ opacity: 0, x: -10 }}
// //                       animate={{ opacity: 1, x: 0 }}
// //                       exit={{ opacity: 0, x: -10 }}
// //                       transition={{ duration: 0.2 }}
// //                     >
// //                       {item.name}
// //                     </motion.span>
// //                   )}
// //                 </AnimatePresence>
// //               </Link>
// //             );
// //           })}
// //         </nav>
// //       </motion.aside>

// //       {/* Main Content */}
// //       <div className="flex-1 flex flex-col">
// //         {/* Top Navbar */}
// //         <header className="flex items-center justify-between bg-white dark:bg-gray-800 shadow px-6 py-3 relative">
// //           {/* Search Bar */}
// //           <div className="flex items-center bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg w-80">
// //             <Search size={18} className="text-gray-500 dark:text-gray-300" />
// //             <input
// //               type="text"
// //               placeholder="Search reports..."
// //               className="ml-2 bg-transparent outline-none text-sm w-full text-gray-700 dark:text-gray-200"
// //             />
// //           </div>

// //           {/* Right Side */}
// //           <div className="flex items-center gap-6">
// //             {/* Dark Mode Toggle */}
// //             <button
// //               onClick={() => setDarkMode(!darkMode)}
// //               className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
// //             >
// //               {darkMode ? (
// //                 <Sun size={18} className="text-yellow-400" />
// //               ) : (
// //                 <Moon size={18} className="text-gray-600" />
// //               )}
// //             </button>

// //             {/* Notifications */}
// //             <div className="relative">
// //               <button
// //                 className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
// //                 onClick={() => setShowDropdown((prev) => !prev)}
// //               >
// //                 <Bell size={20} className="text-gray-600 dark:text-gray-300" />
// //                 {unreadCount > 0 && (
// //                   <motion.span
// //                     key={unreadCount}
// //                     initial={{ scale: 0 }}
// //                     animate={{ scale: 1 }}
// //                     exit={{ scale: 0 }}
// //                     transition={{ type: "spring", stiffness: 500, damping: 20 }}
// //                     className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full"
// //                   >
// //                     {unreadCount}
// //                   </motion.span>
// //                 )}
// //               </button>

// //               {/* Notification Dropdown */}
// //               <AnimatePresence>
// //                 {showDropdown && (
// //                   <motion.div
// //                     initial={{ opacity: 0, y: -10 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     exit={{ opacity: 0, y: -10 }}
// //                     className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-lg shadow-lg border dark:border-gray-700 z-30"
// //                   >
// //                     <div className="flex justify-between items-center px-4 py-2 border-b dark:border-gray-700">
// //                       <span className="font-semibold text-sm">Notifications</span>
// //                       <button
// //                         onClick={clearNotifications}
// //                         className="text-xs text-blue-600 hover:underline"
// //                       >
// //                         Clear all
// //                       </button>
// //                     </div>
// //                     <ul className="max-h-64 overflow-y-auto">
// //                       {notifications.length === 0 ? (
// //                         <li className="px-4 py-3 text-gray-500 text-sm">
// //                           No new notifications
// //                         </li>
// //                       ) : (
// //                         notifications.map((n) => (
// //                           <li
// //                             key={n.id}
// //                             className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
// //                           >
// //                             {n.message}
// //                           </li>
// //                         ))
// //                       )}
// //                     </ul>
// //                   </motion.div>
// //                 )}
// //               </AnimatePresence>
// //             </div>

// //             {/* Avatar */}
// //             <div className="flex items-center gap-2 cursor-pointer">
// //               <img
// //                 src="https://i.pravatar.cc/32"
// //                 alt="user"
// //                 className="w-8 h-8 rounded-full border"
// //               />
// //               {!collapsed && (
// //                 <motion.span
// //                   initial={{ opacity: 0 }}
// //                   animate={{ opacity: 1 }}
// //                   exit={{ opacity: 0 }}
// //                   className="text-sm font-medium text-gray-700 dark:text-gray-200"
// //                 >
// //                   Manish
// //                 </motion.span>
// //               )}
// //             </div>
// //           </div>
// //         </header>

// //         {/* Page Content with transition */}
// //         <AnimatePresence mode="wait">
// //           <motion.main
// //             key={location.pathname}
// //             initial={{ opacity: 0, y: 10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             exit={{ opacity: 0, y: -10 }}
// //             transition={{ duration: 0.3 }}
// //             className="flex-1 overflow-y-auto p-4 text-gray-900 dark:text-gray-100"
// //           >
// //             <Outlet />
// //           </motion.main>
// //         </AnimatePresence>
// //       </div>
// //     </div>
// //   );
// // }





// import React, { useState, useEffect } from "react";
// import { Link, Outlet, useLocation } from "react-router-dom";
// import {
//   LayoutDashboard,
//   FileText,
//   Settings,
//   Bell,
//   Search,
//   Moon,
//   Sun,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNotifications } from "../context/NotificationContext";

// export default function Layout() {
//   const location = useLocation();
//   const [darkMode, setDarkMode] = useState(false);
//   const [collapsed, setCollapsed] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);

//   const { notifications, clearNotifications } = useNotifications();
//   const unreadCount = notifications.length;

//   // Sync dark mode
//   useEffect(() => {
//     if (darkMode) document.documentElement.classList.add("dark");
//     else document.documentElement.classList.remove("dark");
//   }, [darkMode]);

//   const menuItems = [
//     { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
//     { name: "Reports", path: "/reports", icon: <FileText size={18} /> },
//     { name: "Settings", path: "/settings", icon: <Settings size={18} /> },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* Sidebar */}
//       <motion.aside
//         animate={{ width: collapsed ? 80 : 250 }}
//         transition={{ duration: 0.3, ease: "easeInOut" }}
//         className="bg-white shadow-md flex flex-col border-r"
//       >
//         {/* Logo + Collapse Button */}
//         <div className="flex items-center justify-between p-4">
//           {!collapsed && (
//             <motion.span
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="text-xl font-bold text-blue-600"
//             >
//               📊 Dashboard
//             </motion.span>
//           )}
//           <button
//             onClick={() => setCollapsed(!collapsed)}
//             className="p-1 rounded-md hover:bg-gray-100 transition"
//           >
//             {collapsed ? (
//               <ChevronRight size={20} className="text-gray-600" />
//             ) : (
//               <ChevronLeft size={20} className="text-gray-600" />
//             )}
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 mt-2">
//           {menuItems.map((item) => {
//             const active = location.pathname === item.path;
//             return (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 className={`flex items-center gap-3 px-4 py-2 rounded-md mx-2 my-1 transition ${
//                   active
//                     ? "bg-blue-100 text-blue-700 font-semibold"
//                     : "text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 {item.icon}
//                 {!collapsed && <span>{item.name}</span>}
//               </Link>
//             );
//           })}
//         </nav>
//       </motion.aside>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">
//         {/* Top Navbar */}
//         <header className="flex items-center justify-between bg-white shadow px-6 py-3 border-b">
//           {/* Search */}
//           <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-80">
//             <Search size={18} className="text-gray-500" />
//             <input
//               type="text"
//               placeholder="Search reports..."
//               className="ml-2 bg-transparent outline-none text-sm w-full"
//             />
//           </div>

//           {/* Right Controls */}
//           <div className="flex items-center gap-6">
//             {/* Dark Mode Toggle */}
//             <button
//               onClick={() => setDarkMode(!darkMode)}
//               className="p-2 rounded-lg hover:bg-gray-100 transition"
//               title="Toggle Dark Mode"
//             >
//               {darkMode ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} />}
//             </button>

//             {/* Notifications */}
//             <div className="relative">
//               <button
//                 className="relative p-2 rounded-lg hover:bg-gray-100"
//                 onClick={() => setShowDropdown((prev) => !prev)}
//               >
//                 <Bell size={20} className="text-gray-700" />
//                 {unreadCount > 0 && (
//                   <motion.span
//                     key={unreadCount}
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     transition={{ type: "spring", stiffness: 500, damping: 20 }}
//                     className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full"
//                   >
//                     {unreadCount}
//                   </motion.span>
//                 )}
//               </button>

//               {/* Dropdown */}
//               <AnimatePresence>
//                 {showDropdown && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -10 }}
//                     className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border z-30"
//                   >
//                     <div className="flex justify-between items-center px-4 py-2 border-b">
//                       <span className="font-semibold text-sm">Notifications</span>
//                       <button
//                         onClick={clearNotifications}
//                         className="text-xs text-blue-600 hover:underline"
//                       >
//                         Clear all
//                       </button>
//                     </div>
//                     <ul className="max-h-64 overflow-y-auto">
//                       {notifications.length === 0 ? (
//                         <li className="px-4 py-3 text-gray-500 text-sm">
//                           No new notifications
//                         </li>
//                       ) : (
//                         notifications.map((n) => (
//                           <li
//                             key={n.id}
//                             className="px-4 py-3 text-sm text-gray-700 border-b hover:bg-gray-50"
//                           >
//                             {n.message}
//                           </li>
//                         ))
//                       )}
//                     </ul>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             {/* Avatar */}
//             <div className="flex items-center gap-2 cursor-pointer">
//               <img
//                 src="https://i.pravatar.cc/32"
//                 alt="user"
//                 className="w-8 h-8 rounded-full border"
//               />
//               {!collapsed && <span className="text-sm font-medium text-gray-700">Manish</span>}
//             </div>
//           </div>
//         </header>

//         {/* Routed Content */}
//         <AnimatePresence mode="wait">
//           <motion.main
//             key={location.pathname}
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             transition={{ duration: 0.3 }}
//             className="flex-1 overflow-y-auto p-6"
//           >
//             <Outlet />
//           </motion.main>
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Settings,
  Bell,
  Search,
  Moon,
  Sun,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNotifications } from "../context/NotificationContext";

export default function Layout() {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const { notifications, clearNotifications } = useNotifications();
  const unreadCount = notifications.length;

  // Sync dark mode
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Reports", path: "/reports", icon: <FileText size={18} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -250 }}
            animate={{ x: 0 }}
            exit={{ x: -250 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-md z-50 flex flex-col"
          >
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
              <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                📊 Dashboard
              </span>
              <button onClick={() => setSidebarOpen(false)} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                <X size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Menu Items */}
            <nav className="flex-1 mt-2">
              {menuItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)} // auto close after click
                    className={`flex items-center gap-3 px-4 py-2 rounded-md mx-2 my-1 transition ${
                      active
                        ? "bg-blue-500 text-white"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="flex items-center justify-between bg-white dark:bg-gray-800 shadow px-6 py-3 border-b dark:border-gray-700">
          {/* Left: Hamburger + Search */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Menu size={22} className="text-gray-700 dark:text-gray-200" />
            </button>

            {/* Search Bar */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg w-80">
              <Search size={18} className="text-gray-500 dark:text-gray-300" />
              <input
                type="text"
                placeholder="Search reports..."
                className="ml-2 bg-transparent outline-none text-sm w-full text-gray-700 dark:text-gray-200"
              />
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-6">
            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <Bell size={20} className="text-gray-600 dark:text-gray-300" />
                {unreadCount > 0 && (
                  <motion.span
                    key={unreadCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full"
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-lg shadow-lg border dark:border-gray-700 z-30"
                  >
                    <div className="flex justify-between items-center px-4 py-2 border-b dark:border-gray-700">
                      <span className="font-semibold text-sm">Notifications</span>
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        Clear all
                      </button>
                    </div>
                    <ul className="max-h-64 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <li className="px-4 py-3 text-gray-500 text-sm">
                          No new notifications
                        </li>
                      ) : (
                        notifications.map((n) => (
                          <li
                            key={n.id}
                            className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            {n.message}
                          </li>
                        ))
                      )}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src="https://i.pravatar.cc/32"
                alt="user"
                className="w-8 h-8 rounded-full border"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Manish
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-y-auto p-6 text-gray-900 dark:text-gray-100"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
