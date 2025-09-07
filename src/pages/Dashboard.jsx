
// import React, { useEffect, useState, useMemo } from "react";
// import { motion } from "framer-motion";
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, CartesianGrid
// } from "recharts";
// import {
//   FileText, DollarSign, Users, Download, Moon, Sun, RotateCcw
// } from "lucide-react";

// import sampleData from "../data/sample.json";

// function useCountUp(target, duration = 2000) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     let start = 0;
//     const step = Math.abs(Math.floor(duration / (target || 1)));
//     const timer = setInterval(() => {
//       start += 1;
//       setCount(start);
//       if (start >= target) clearInterval(timer);
//     }, step);
//     return () => clearInterval(timer);
//   }, [target, duration]);
//   return count;
// }

// export default function Dashboard() {
//   const [darkMode, setDarkMode] = useState(false);

//   // Filters
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("");
//   const [city, setCity] = useState("");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 10;

//   const resetFilters = () => {
//     setSearch("");
//     setStatus("");
//     setCity("");
//     setFromDate("");
//     setToDate("");
//     setCurrentPage(1);
//   };

//   // Filtered data
//   const filteredData = useMemo(() => {
//     return sampleData.filter((row) => {
//       const orderDate = new Date(row.orderDate);
//       const from = fromDate ? new Date(fromDate) : null;
//       const to = toDate ? new Date(toDate) : null;

//       return (
//         (search === "" || row.customer.toLowerCase().includes(search.toLowerCase())) &&
//         (status === "" || row.status === status) &&
//         (city === "" || row.city === city) &&
//         (!from || orderDate >= from) &&
//         (!to || orderDate <= to)
//       );
//     });
//   }, [search, status, city, fromDate, toDate]);

//   // Paginated data
//   const totalPages = Math.ceil(filteredData.length / pageSize);
//   const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

//   // Stats
//   const totalReports = filteredData.length;
//   const totalRevenue = filteredData.reduce((s, r) => s + (r.amount || 0), 0);
//   const totalUsers = new Set(filteredData.map((r) => r.customer)).size;

//   const animatedReports = useCountUp(totalReports);
//   const animatedRevenue = useCountUp(totalRevenue);
//   const animatedUsers = useCountUp(totalUsers);

//   // Charts Data
//   const monthlyRevenue = filteredData.reduce((acc, row) => {
//     const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
//     acc[month] = (acc[month] || 0) + row.amount;
//     return acc;
//   }, {});
//   const revenueData = Object.entries(monthlyRevenue).map(([month, revenue]) => ({ month, revenue }));

//   const monthlyUsers = filteredData.reduce((acc, row) => {
//     const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
//     if (!acc[month]) acc[month] = new Set();
//     acc[month].add(row.customer);
//     return acc;
//   }, {});
//   const userGrowth = Object.entries(monthlyUsers).map(([m, u]) => ({ month: m, users: u.size }));

//   return (
//     <div className={darkMode ? "dark bg-gray-900 min-h-screen p-6 space-y-10" : "bg-gray-50 min-h-screen p-6 space-y-10"}>

//       {/* Toolbar */}
//       <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
//         <h1 className="text-xl font-bold">📊 Dashboard</h1>
//         <div className="flex gap-3 items-center">
//           <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
//             {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
//           </button>
//         </div>
//       </div>

//       {/* Filters Above Stats (Sticky) */}
//       <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow flex flex-wrap gap-4 items-center sticky top-0 z-10">
//         <input
//           type="text"
//           placeholder="🔍 Search customer..."
//           value={search}
//           className="px-4 py-2 w-64 rounded-lg border dark:border-gray-600 
//                      bg-gray-50 dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200"
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <select
//           value={status}
//           className="px-4 py-2 rounded-lg border dark:border-gray-600 
//                      bg-gray-50 dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200"
//           onChange={(e) => setStatus(e.target.value)}
//         >
//           <option value="">All Status</option>
//           <option value="Pending">Pending</option>
//           <option value="Shipped">Shipped</option>
//           <option value="Delivered">Delivered</option>
//           <option value="Cancelled">Cancelled</option>
//           <option value="Processing">Processing</option>
//         </select>
//         <select
//           value={city}
//           className="px-4 py-2 rounded-lg border dark:border-gray-600 
//                      bg-gray-50 dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200"
//           onChange={(e) => setCity(e.target.value)}
//         >
//           <option value="">All Cities</option>
//           {[...new Set(sampleData.map((r) => r.city))].map((c) => (
//             <option key={c} value={c}>{c}</option>
//           ))}
//         </select>

//         {/* Date Range Filter */}
//         <div className="flex gap-2 items-center">
//           <input
//             type="date"
//             className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//           />
//           <span className="text-gray-600 dark:text-gray-300">to</span>
//           <input
//             type="date"
//             className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//           />
//         </div>

//         {/* Reset Button */}
//         <button
//           onClick={resetFilters}
//           className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm"
//         >
//           <RotateCcw size={14}/> Reset
//         </button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {[{ title: "Reports Generated", value: animatedReports, icon: <FileText />, color: "bg-blue-500" },
//           { title: "Total Revenue", value: `₹${animatedRevenue}`, icon: <DollarSign />, color: "bg-green-500" },
//           { title: "Active Users", value: animatedUsers, icon: <Users />, color: "bg-purple-500" }].map((card, i) => (
//           <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }}
//             className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800 flex items-center gap-4">
//             <div className={`${card.color} p-3 rounded-xl text-white`}>{card.icon}</div>
//             <div>
//               <p className="text-gray-500 dark:text-gray-400 text-sm">{card.title}</p>
//               <p className="text-2xl font-bold">{card.value}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
//           <h2 className="font-semibold mb-4">Revenue Over Time</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={revenueData}>
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="revenue" fill="#4f46e5" />
//             </BarChart>
//           </ResponsiveContainer>
//         </motion.div>

//         <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
//           <h2 className="font-semibold mb-4">User Growth</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={userGrowth}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot />
//             </LineChart>
//           </ResponsiveContainer>
//         </motion.div>
//       </div>

//       {/* Report Table */}
//       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
//         {/* Header */}
//         <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white">
//           <h2 className="text-lg font-semibold">Recent Reports</h2>
//           <div className="flex gap-2">
//             <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-sm">
//               <Download size={14}/> CSV
//             </button>
//             <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 transition text-sm">
//               📄 PDF
//             </button>
//             <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 transition text-sm">
//               🖨 Print
//             </button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300 border-collapse">
//             <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 sticky top-0 shadow">
//               <tr>
//                 {["ID", "Order Date", "Customer", "Status", "City", "Amount", "Items", "Channel"].map((col) => (
//                   <th key={col} className="px-6 py-3 text-xs font-semibold uppercase border-r last:border-0">{col}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedData.map((row, i) => (
//                 <tr key={row.id} className={`transition hover:bg-gray-50 dark:hover:bg-gray-700 ${i % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-900"}`}>
//                   <td className="px-6 py-3 border-r">{row.id}</td>
//                   <td className="px-6 py-3 border-r">{row.orderDate}</td>
//                   <td className="px-6 py-3 border-r">{row.customer}</td>
//                   <td className="px-6 py-3 border-r">
//                     <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
//                       row.status === "Delivered" ? "bg-green-100 text-green-600" :
//                       row.status === "Shipped" ? "bg-blue-100 text-blue-600" :
//                       row.status === "Cancelled" ? "bg-red-100 text-red-600" :
//                       "bg-yellow-100 text-yellow-600"
//                     }`}>
//                       {row.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-3 border-r">{row.city}</td>
//                   <td className="px-6 py-3 border-r">₹{row.amount}</td>
//                   <td className="px-6 py-3 border-r">{row.items}</td>
//                   <td className="px-6 py-3">{row.channel}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-between items-center px-6 py-4 border-t dark:border-gray-700">
//           <p className="text-sm text-gray-600 dark:text-gray-400">
//             Showing {(currentPage - 1) * pageSize + 1} – {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length}
//           </p>
//           <div className="flex gap-2">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((p) => p - 1)}
//               className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
//             >
//               Prev
//             </button>
//             <button
//               disabled={currentPage === totalPages || totalPages === 0}
//               onClick={() => setCurrentPage((p) => p + 1)}
//               className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState, useMemo } from "react";
// import { motion } from "framer-motion";
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, CartesianGrid
// } from "recharts";
// import {
//   FileText, DollarSign, Users, Download, Moon, Sun, RotateCcw
// } from "lucide-react";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import * as XLSX from "xlsx";

// import sampleData from "../data/sample.json";

// function useCountUp(target, duration = 2000) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     let start = 0;
//     const step = Math.abs(Math.floor(duration / (target || 1)));
//     const timer = setInterval(() => {
//       start += 1;
//       setCount(start);
//       if (start >= target) clearInterval(timer);
//     }, step);
//     return () => clearInterval(timer);
//   }, [target, duration]);
//   return count;
// }

// export default function Dashboard() {
//   const [darkMode, setDarkMode] = useState(false);

//   // Filters
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("");
//   const [city, setCity] = useState("");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 10;

//   const resetFilters = () => {
//     setSearch("");
//     setStatus("");
//     setCity("");
//     setFromDate("");
//     setToDate("");
//     setCurrentPage(1);
//   };

//   // Filtered data
//   const filteredData = useMemo(() => {
//     return sampleData.filter((row) => {
//       const orderDate = new Date(row.orderDate);
//       const from = fromDate ? new Date(fromDate) : null;
//       const to = toDate ? new Date(toDate) : null;

//       return (
//         (search === "" || row.customer.toLowerCase().includes(search.toLowerCase())) &&
//         (status === "" || row.status === status) &&
//         (city === "" || row.city === city) &&
//         (!from || orderDate >= from) &&
//         (!to || orderDate <= to)
//       );
//     });
//   }, [search, status, city, fromDate, toDate]);

//   // Paginated data
//   const totalPages = Math.ceil(filteredData.length / pageSize);
//   const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

//   // Stats
//   const totalReports = filteredData.length;
//   const totalRevenue = filteredData.reduce((s, r) => s + (r.amount || 0), 0);
//   const totalUsers = new Set(filteredData.map((r) => r.customer)).size;

//   const animatedReports = useCountUp(totalReports);
//   const animatedRevenue = useCountUp(totalRevenue);
//   const animatedUsers = useCountUp(totalUsers);

//   // Charts Data
//   const monthlyRevenue = filteredData.reduce((acc, row) => {
//     const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
//     acc[month] = (acc[month] || 0) + row.amount;
//     return acc;
//   }, {});
//   const revenueData = Object.entries(monthlyRevenue).map(([month, revenue]) => ({ month, revenue }));

//   const monthlyUsers = filteredData.reduce((acc, row) => {
//     const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
//     if (!acc[month]) acc[month] = new Set();
//     acc[month].add(row.customer);
//     return acc;
//   }, {});
//   const userGrowth = Object.entries(monthlyUsers).map(([m, u]) => ({ month: m, users: u.size }));

//   // ---------- Export Handlers ----------
//   const exportCSV = () => {
//     const headers = ["ID", "Order Date", "Customer", "Status", "City", "Amount", "Items", "Channel"];
//     const rows = filteredData.map(r => [
//       r.id, r.orderDate, r.customer, r.status, r.city, r.amount, r.items, r.channel
//     ]);

//     const csv = [headers, ...rows].map(e => e.join(",")).join("\n");
//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
//     link.download = "reports.csv";
//     link.click();
//     URL.revokeObjectURL(url);
//   };

//   const exportExcel = () => {
//     const worksheet = XLSX.utils.json_to_sheet(filteredData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
//     XLSX.writeFile(workbook, "reports.xlsx");
//   };

//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Reports", 14, 15);
//     autoTable(doc, {
//       startY: 20,
//       head: [["ID", "Order Date", "Customer", "Status", "City", "Amount", "Items", "Channel"]],
//       body: filteredData.map(r => [
//         r.id, r.orderDate, r.customer, r.status, r.city, r.amount, r.items, r.channel
//       ]),
//     });
//     doc.save("reports.pdf");
//   };

//   const printTable = () => {
//     const printWindow = window.open("", "_blank");
//     const tableHTML = `
//       <html>
//         <head>
//           <title>Reports</title>
//           <style>
//             table { width: 100%; border-collapse: collapse; }
//             th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
//             th { background: #f4f4f4; }
//           </style>
//         </head>
//         <body>
//           <h2>Reports</h2>
//           <table>
//             <thead>
//               <tr>
//                 <th>ID</th><th>Order Date</th><th>Customer</th><th>Status</th><th>City</th><th>Amount</th><th>Items</th><th>Channel</th>
//               </tr>
//             </thead>
//             <tbody>
//               ${filteredData.map(r => `
//                 <tr>
//                   <td>${r.id}</td><td>${r.orderDate}</td><td>${r.customer}</td>
//                   <td>${r.status}</td><td>${r.city}</td><td>${r.amount}</td>
//                   <td>${r.items}</td><td>${r.channel}</td>
//                 </tr>`).join("")}
//             </tbody>
//           </table>
//         </body>
//       </html>`;
//     printWindow.document.write(tableHTML);
//     printWindow.document.close();
//     printWindow.print();
//   };

//   return (
//     <div className={darkMode ? "dark bg-gray-900 min-h-screen p-6 space-y-10" : "bg-gray-50 min-h-screen p-6 space-y-10"}>

//       {/* Toolbar */}
//       <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
//         <h1 className="text-xl font-bold">📊 Dashboard</h1>
//         <div className="flex gap-3 items-center">
//           <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
//             {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
//           </button>
//         </div>
//       </div>

//       {/* Filters Above Stats */}
//       <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow flex flex-wrap gap-4 items-center sticky top-0 z-10">
//         <input type="text" placeholder="🔍 Search customer..." value={search}
//           className="px-4 py-2 w-64 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//           onChange={(e) => setSearch(e.target.value)} />
//         <select value={status}
//           className="px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//           onChange={(e) => setStatus(e.target.value)}>
//           <option value="">All Status</option>
//           <option value="Pending">Pending</option>
//           <option value="Shipped">Shipped</option>
//           <option value="Delivered">Delivered</option>
//           <option value="Cancelled">Cancelled</option>
//           <option value="Processing">Processing</option>
//         </select>
//         <select value={city}
//           className="px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//           onChange={(e) => setCity(e.target.value)}>
//           <option value="">All Cities</option>
//           {[...new Set(sampleData.map((r) => r.city))].map((c) => (
//             <option key={c} value={c}>{c}</option>
//           ))}
//         </select>
//         <div className="flex gap-2 items-center">
//           <input type="date" className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//             value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
//           <span className="text-gray-600 dark:text-gray-300">to</span>
//           <input type="date" className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//             value={toDate} onChange={(e) => setToDate(e.target.value)} />
//         </div>
//         <button onClick={resetFilters}
//           className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm">
//           <RotateCcw size={14}/> Reset
//         </button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {[{ title: "Reports Generated", value: animatedReports, icon: <FileText />, color: "bg-blue-500" },
//           { title: "Total Revenue", value: `₹${animatedRevenue}`, icon: <DollarSign />, color: "bg-green-500" },
//           { title: "Active Users", value: animatedUsers, icon: <Users />, color: "bg-purple-500" }].map((card, i) => (
//           <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }}
//             className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800 flex items-center gap-4">
//             <div className={`${card.color} p-3 rounded-xl text-white`}>{card.icon}</div>
//             <div>
//               <p className="text-gray-500 dark:text-gray-400 text-sm">{card.title}</p>
//               <p className="text-2xl font-bold">{card.value}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
//           <h2 className="font-semibold mb-4">Revenue Over Time</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={revenueData}>
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="revenue" fill="#4f46e5" />
//             </BarChart>
//           </ResponsiveContainer>
//         </motion.div>

//         <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
//           <h2 className="font-semibold mb-4">User Growth</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={userGrowth}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot />
//             </LineChart>
//           </ResponsiveContainer>
//         </motion.div>
//       </div>

//       {/* Report Table */}
//       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
//         <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white">
//           <h2 className="text-lg font-semibold">Recent Reports</h2>
//           <div className="flex gap-2">
//             <button onClick={exportCSV} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-sm">
//               <Download size={14}/> CSV
//             </button>
//             <button onClick={exportExcel} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 transition text-sm">
//               📊 Excel
//             </button>
//             <button onClick={exportPDF} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 transition text-sm">
//               📄 PDF
//             </button>
//             <button onClick={printTable} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 transition text-sm">
//               🖨 Print
//             </button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300 border-collapse">
//             <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 sticky top-0 shadow">
//               <tr>
//                 {["ID", "Order Date", "Customer", "Status", "City", "Amount", "Items", "Channel"].map((col) => (
//                   <th key={col} className="px-6 py-3 text-xs font-semibold uppercase border-r last:border-0">{col}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedData.map((row, i) => (
//                 <tr key={row.id} className={`transition hover:bg-gray-50 dark:hover:bg-gray-700 ${i % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-900"}`}>
//                   <td className="px-6 py-3 border-r">{row.id}</td>
//                   <td className="px-6 py-3 border-r">{row.orderDate}</td>
//                   <td className="px-6 py-3 border-r">{row.customer}</td>
//                   <td className="px-6 py-3 border-r">
//                     <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
//                       row.status === "Delivered" ? "bg-green-100 text-green-600" :
//                       row.status === "Shipped" ? "bg-blue-100 text-blue-600" :
//                       row.status === "Cancelled" ? "bg-red-100 text-red-600" :
//                       "bg-yellow-100 text-yellow-600"
//                     }`}>
//                       {row.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-3 border-r">{row.city}</td>
//                   <td className="px-6 py-3 border-r">₹{row.amount}</td>
//                   <td className="px-6 py-3 border-r">{row.items}</td>
//                   <td className="px-6 py-3">{row.channel}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-between items-center px-6 py-4 border-t dark:border-gray-700">
//           <p className="text-sm text-gray-600 dark:text-gray-400">
//             Showing {(currentPage - 1) * pageSize + 1} – {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length}
//           </p>
//           <div className="flex gap-2">
//             <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}
//               className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50">Prev</button>
//             <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage((p) => p + 1)}
//               className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50">Next</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// import React, { useEffect, useState, useMemo } from "react";
// import { motion } from "framer-motion";
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, CartesianGrid
// } from "recharts";
// import {
//   FileText, DollarSign, Users, Download, Moon, Sun, RotateCcw
// } from "lucide-react";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import * as XLSX from "xlsx";

// import sampleData from "../data/sample.json";

// function useCountUp(target, duration = 2000) {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     let start = 0;
//     const step = Math.abs(Math.floor(duration / (target || 1)));
//     const timer = setInterval(() => {
//       start += 1;
//       setCount(start);
//       if (start >= target) clearInterval(timer);
//     }, step);
//     return () => clearInterval(timer);
//   }, [target, duration]);
//   return count;
// }

// export default function Dashboard() {
//   const [darkMode, setDarkMode] = useState(false);

//   // Filters
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("");
//   const [city, setCity] = useState("");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");

//   // Sorting
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

//   // Column Customization
//   const allColumns = [
//     "ID", "Order Date", "Customer", "Status", "City", "Amount", "Items", "Channel"
//   ];
//   const [visibleColumns, setVisibleColumns] = useState(allColumns);
//   const [showColumnSelector, setShowColumnSelector] = useState(false);

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 10;

//   const resetFilters = () => {
//     setSearch("");
//     setStatus("");
//     setCity("");
//     setFromDate("");
//     setToDate("");
//     setCurrentPage(1);
//   };

//   // Filtered data
//   const filteredData = useMemo(() => {
//     return sampleData.filter((row) => {
//       const orderDate = new Date(row.orderDate);
//       const from = fromDate ? new Date(fromDate) : null;
//       const to = toDate ? new Date(toDate) : null;

//       return (
//         (search === "" || row.customer.toLowerCase().includes(search.toLowerCase())) &&
//         (status === "" || row.status === status) &&
//         (city === "" || row.city === city) &&
//         (!from || orderDate >= from) &&
//         (!to || orderDate <= to)
//       );
//     });
//   }, [search, status, city, fromDate, toDate]);

//   // Sorted Data
//   const sortedData = useMemo(() => {
//     let sortable = [...filteredData];
//     if (sortConfig.key) {
//       sortable.sort((a, b) => {
//         let valA = a[sortConfig.key];
//         let valB = b[sortConfig.key];

//         if (typeof valA === "string") valA = valA.toLowerCase();
//         if (typeof valB === "string") valB = valB.toLowerCase();

//         if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
//         if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
//         return 0;
//       });
//     }
//     return sortable;
//   }, [filteredData, sortConfig]);

//   // Paginated data
//   const totalPages = Math.ceil(sortedData.length / pageSize);
//   const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

//   // Stats
//   const totalReports = filteredData.length;
//   const totalRevenue = filteredData.reduce((s, r) => s + (r.amount || 0), 0);
//   const totalUsers = new Set(filteredData.map((r) => r.customer)).size;

//   const animatedReports = useCountUp(totalReports);
//   const animatedRevenue = useCountUp(totalRevenue);
//   const animatedUsers = useCountUp(totalUsers);

//   // Charts Data
//   const monthlyRevenue = filteredData.reduce((acc, row) => {
//     const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
//     acc[month] = (acc[month] || 0) + row.amount;
//     return acc;
//   }, {});
//   const revenueData = Object.entries(monthlyRevenue).map(([month, revenue]) => ({ month, revenue }));

//   const monthlyUsers = filteredData.reduce((acc, row) => {
//     const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
//     if (!acc[month]) acc[month] = new Set();
//     acc[month].add(row.customer);
//     return acc;
//   }, {});
//   const userGrowth = Object.entries(monthlyUsers).map(([m, u]) => ({ month: m, users: u.size }));

//   // ---------- Export Handlers ----------
//   const exportCSV = () => {
//     const headers = visibleColumns;
//     const rows = filteredData.map(r =>
//       headers.map(col => {
//         switch (col) {
//           case "ID": return r.id;
//           case "Order Date": return r.orderDate;
//           case "Customer": return r.customer;
//           case "Status": return r.status;
//           case "City": return r.city;
//           case "Amount": return r.amount;
//           case "Items": return r.items;
//           case "Channel": return r.channel;
//           default: return "";
//         }
//       })
//     );
//     const csv = [headers, ...rows].map(e => e.join(",")).join("\n");
//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
//     link.download = "reports.csv";
//     link.click();
//     URL.revokeObjectURL(url);
//   };

//   const exportExcel = () => {
//     const worksheet = XLSX.utils.json_to_sheet(filteredData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
//     XLSX.writeFile(workbook, "reports.xlsx");
//   };

//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Reports", 14, 15);
//     autoTable(doc, {
//       startY: 20,
//       head: [visibleColumns],
//       body: filteredData.map(r =>
//         visibleColumns.map(col => {
//           switch (col) {
//             case "ID": return r.id;
//             case "Order Date": return r.orderDate;
//             case "Customer": return r.customer;
//             case "Status": return r.status;
//             case "City": return r.city;
//             case "Amount": return r.amount;
//             case "Items": return r.items;
//             case "Channel": return r.channel;
//             default: return "";
//           }
//         })
//       ),
//     });
//     doc.save("reports.pdf");
//   };

//   const printTable = () => {
//     const printWindow = window.open("", "_blank");
//     const tableHTML = `
//       <html>
//         <head>
//           <title>Reports</title>
//           <style>
//             table { width: 100%; border-collapse: collapse; }
//             th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
//             th { background: #f4f4f4; }
//           </style>
//         </head>
//         <body>
//           <h2>Reports</h2>
//           <table>
//             <thead>
//               <tr>${visibleColumns.map(c => `<th>${c}</th>`).join("")}</tr>
//             </thead>
//             <tbody>
//               ${filteredData.map(r => `
//                 <tr>${visibleColumns.map(col => {
//                   switch (col) {
//                     case "ID": return `<td>${r.id}</td>`;
//                     case "Order Date": return `<td>${r.orderDate}</td>`;
//                     case "Customer": return `<td>${r.customer}</td>`;
//                     case "Status": return `<td>${r.status}</td>`;
//                     case "City": return `<td>${r.city}</td>`;
//                     case "Amount": return `<td>${r.amount}</td>`;
//                     case "Items": return `<td>${r.items}</td>`;
//                     case "Channel": return `<td>${r.channel}</td>`;
//                     default: return "";
//                   }
//                 }).join("")}</tr>
//               `).join("")}
//             </tbody>
//           </table>
//         </body>
//       </html>`;
//     printWindow.document.write(tableHTML);
//     printWindow.document.close();
//     printWindow.print();
//   };

//   // Column toggle handler
//   const toggleColumn = (col) => {
//     setVisibleColumns(prev =>
//       prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
//     );
//   };

//   const handleSort = (col) => {
//     let key = col.replace(" ", "").toLowerCase(); // Map label to object key
//     if (col === "Order Date") key = "orderDate";
//     if (col === "Customer") key = "customer";
//     if (col === "Status") key = "status";
//     if (col === "City") key = "city";
//     if (col === "Amount") key = "amount";
//     if (col === "Items") key = "items";
//     if (col === "Channel") key = "channel";
//     if (col === "ID") key = "id";

//     setSortConfig(prev => ({
//       key,
//       direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc"
//     }));
//   };

//   return (
//     <div className={darkMode ? "dark bg-gray-900 min-h-screen p-6 space-y-10" : "bg-gray-50 min-h-screen p-6 space-y-10"}>

//       {/* Toolbar */}
//       <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
//         <h1 className="text-xl font-bold">📊 Dashboard</h1>
//         <div className="flex gap-3 items-center">
//           <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
//             {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
//           </button>
//         </div>
//       </div>

//       {/* Filters Above Stats */}
//       <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow flex flex-wrap gap-4 items-center sticky top-0 z-10">
//         <input type="text" placeholder="🔍 Search customer..." value={search}
//           className="px-4 py-2 w-64 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//           onChange={(e) => setSearch(e.target.value)} />
//         <select value={status}
//           className="px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//           onChange={(e) => setStatus(e.target.value)}>
//           <option value="">All Status</option>
//           <option value="Pending">Pending</option>
//           <option value="Shipped">Shipped</option>
//           <option value="Delivered">Delivered</option>
//           <option value="Cancelled">Cancelled</option>
//           <option value="Processing">Processing</option>
//         </select>
//         <select value={city}
//           className="px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//           onChange={(e) => setCity(e.target.value)}>
//           <option value="">All Cities</option>
//           {[...new Set(sampleData.map((r) => r.city))].map((c) => (
//             <option key={c} value={c}>{c}</option>
//           ))}
//         </select>
//         <div className="flex gap-2 items-center">
//           <input type="date" className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//             value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
//           <span className="text-gray-600 dark:text-gray-300">to</span>
//           <input type="date" className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
//             value={toDate} onChange={(e) => setToDate(e.target.value)} />
//         </div>
//         <button onClick={resetFilters}
//           className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm">
//           <RotateCcw size={14}/> Reset
//         </button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {[{ title: "Reports Generated", value: animatedReports, icon: <FileText />, color: "bg-blue-500" },
//           { title: "Total Revenue", value: `₹${animatedRevenue}`, icon: <DollarSign />, color: "bg-green-500" },
//           { title: "Active Users", value: animatedUsers, icon: <Users />, color: "bg-purple-500" }].map((card, i) => (
//           <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }}
//             className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800 flex items-center gap-4">
//             <div className={`${card.color} p-3 rounded-xl text-white`}>{card.icon}</div>
//             <div>
//               <p className="text-gray-500 dark:text-gray-400 text-sm">{card.title}</p>
//               <p className="text-2xl font-bold">{card.value}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
//           <h2 className="font-semibold mb-4">Revenue Over Time</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={revenueData}>
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="revenue" fill="#4f46e5" />
//             </BarChart>
//           </ResponsiveContainer>
//         </motion.div>

//         <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
//           <h2 className="font-semibold mb-4">User Growth</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={userGrowth}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot />
//             </LineChart>
//           </ResponsiveContainer>
//         </motion.div>
//       </div>

//       {/* Report Table */}
//       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
//         <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white">
//           <h2 className="text-lg font-semibold">Recent Reports</h2>
//           <div className="flex gap-2">
//             <button onClick={() => setShowColumnSelector(!showColumnSelector)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 transition text-sm">
//               ⚙️ Columns
//             </button>
//             <button onClick={exportCSV} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-sm">
//               <Download size={14}/> CSV
//             </button>
//             <button onClick={exportExcel} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 transition text-sm">
//               📊 Excel
//             </button>
//             <button onClick={exportPDF} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 transition text-sm">
//               📄 PDF
//             </button>
//             <button onClick={printTable} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 transition text-sm">
//               🖨 Print
//             </button>
//           </div>
//         </div>

//         {/* Column Selector */}
//         {showColumnSelector && (
//           <div className="bg-gray-100 dark:bg-gray-700 px-6 py-3 flex flex-wrap gap-4">
//             {allColumns.map(col => (
//               <label key={col} className="flex items-center gap-1 text-sm">
//                 <input type="checkbox" checked={visibleColumns.includes(col)} onChange={() => toggleColumn(col)} />
//                 {col}
//               </label>
//             ))}
//           </div>
//         )}

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300 border-collapse">
//             <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
//               <tr>
//                 {visibleColumns.map((col) => (
//                   <th key={col}
//                     onClick={() => handleSort(col)}
//                     className="px-6 py-3 font-semibold cursor-pointer hover:underline">
//                     {col} {sortConfig.key === col.toLowerCase() && (sortConfig.direction === "asc" ? "▲" : "▼")}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedData.map((row) => (
//                 <tr key={row.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
//                   {visibleColumns.includes("ID") && <td className="px-6 py-3">{row.id}</td>}
//                   {visibleColumns.includes("Order Date") && <td className="px-6 py-3">{row.orderDate}</td>}
//                   {visibleColumns.includes("Customer") && <td className="px-6 py-3">{row.customer}</td>}
//                   {visibleColumns.includes("Status") && <td className="px-6 py-3">{row.status}</td>}
//                   {visibleColumns.includes("City") && <td className="px-6 py-3">{row.city}</td>}
//                   {visibleColumns.includes("Amount") && <td className="px-6 py-3">₹{row.amount}</td>}
//                   {visibleColumns.includes("Items") && <td className="px-6 py-3">{row.items}</td>}
//                   {visibleColumns.includes("Channel") && <td className="px-6 py-3">{row.channel}</td>}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 text-sm">
//           <span>Page {currentPage} of {totalPages}</span>
//           <div className="flex gap-2">
//             <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}
//               className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-600 disabled:opacity-50">Prev</button>
//             <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}
//               className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-600 disabled:opacity-50">Next</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid
} from "recharts";
import {
  FileText, DollarSign, Users, Download, Moon, Sun, RotateCcw
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

import sampleData from "../data/sample.json";

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.abs(Math.floor(duration / (target || 1)));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [city, setCity] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Sorting
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Column Customization
  const allColumns = [
    "ID", "Order Date", "Customer", "Status", "City", "Amount", "Items", "Channel"
  ];
  const [visibleColumns, setVisibleColumns] = useState(allColumns);
  const [showColumnSelector, setShowColumnSelector] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setCity("");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  };

  // Filtered data
  const filteredData = useMemo(() => {
    return sampleData.filter((row) => {
      const orderDate = new Date(row.orderDate);
      const from = fromDate ? new Date(fromDate) : null;
      const to = toDate ? new Date(toDate) : null;

      return (
        (search === "" || row.customer.toLowerCase().includes(search.toLowerCase())) &&
        (status === "" || row.status === status) &&
        (city === "" || row.city === city) &&
        (!from || orderDate >= from) &&
        (!to || orderDate <= to)
      );
    });
  }, [search, status, city, fromDate, toDate]);

  // Sorted Data
  const sortedData = useMemo(() => {
    let sortable = [...filteredData];
    if (sortConfig.key) {
      sortable.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();

        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortable;
  }, [filteredData, sortConfig]);

  // Paginated data
  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Stats
  const totalReports = filteredData.length;
  const totalRevenue = filteredData.reduce((s, r) => s + (r.amount || 0), 0);
  const totalUsers = new Set(filteredData.map((r) => r.customer)).size;

  const animatedReports = useCountUp(totalReports);
  const animatedRevenue = useCountUp(totalRevenue);
  const animatedUsers = useCountUp(totalUsers);

  // Charts Data
  const monthlyRevenue = filteredData.reduce((acc, row) => {
    const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
    acc[month] = (acc[month] || 0) + row.amount;
    return acc;
  }, {});
  const revenueData = Object.entries(monthlyRevenue).map(([month, revenue]) => ({ month, revenue }));

  const monthlyUsers = filteredData.reduce((acc, row) => {
    const month = new Date(row.orderDate).toLocaleString("default", { month: "short" });
    if (!acc[month]) acc[month] = new Set();
    acc[month].add(row.customer);
    return acc;
  }, {});
  const userGrowth = Object.entries(monthlyUsers).map(([m, u]) => ({ month: m, users: u.size }));

  // ---------- Export Handlers ----------
  const exportCSV = () => {
    const headers = visibleColumns;
    const rows = filteredData.map(r =>
      headers.map(col => {
        switch (col) {
          case "ID": return r.id;
          case "Order Date": return r.orderDate;
          case "Customer": return r.customer;
          case "Status": return r.status;
          case "City": return r.city;
          case "Amount": return r.amount;
          case "Items": return r.items;
          case "Channel": return r.channel;
          default: return "";
        }
      })
    );
    const csv = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "reports.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
    XLSX.writeFile(workbook, "reports.xlsx");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Reports", 14, 15);
    autoTable(doc, {
      startY: 20,
      head: [visibleColumns],
      body: filteredData.map(r =>
        visibleColumns.map(col => {
          switch (col) {
            case "ID": return r.id;
            case "Order Date": return r.orderDate;
            case "Customer": return r.customer;
            case "Status": return r.status;
            case "City": return r.city;
            case "Amount": return r.amount;
            case "Items": return r.items;
            case "Channel": return r.channel;
            default: return "";
          }
        })
      ),
    });
    doc.save("reports.pdf");
  };

  const printTable = () => {
    const printWindow = window.open("", "_blank");
    const tableHTML = `
      <html>
        <head>
          <title>Reports</title>
          <style>
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
            th { background: #f4f4f4; }
          </style>
        </head>
        <body>
          <h2>Reports</h2>
          <table>
            <thead>
              <tr>${visibleColumns.map(c => `<th>${c}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${filteredData.map(r => `
                <tr>${visibleColumns.map(col => {
                  switch (col) {
                    case "ID": return `<td>${r.id}</td>`;
                    case "Order Date": return `<td>${r.orderDate}</td>`;
                    case "Customer": return `<td>${r.customer}</td>`;
                    case "Status": return `<td>${r.status}</td>`;
                    case "City": return `<td>${r.city}</td>`;
                    case "Amount": return `<td>${r.amount}</td>`;
                    case "Items": return `<td>${r.items}</td>`;
                    case "Channel": return `<td>${r.channel}</td>`;
                    default: return "";
                  }
                }).join("")}</tr>
              `).join("")}
            </tbody>
          </table>
        </body>
      </html>`;
    printWindow.document.write(tableHTML);
    printWindow.document.close();
    printWindow.print();
  };

  // Column toggle handler
  const toggleColumn = (col) => {
    setVisibleColumns(prev =>
      prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
    );
  };

  const handleSort = (col) => {
    let key = col.replace(" ", "").toLowerCase();
    if (col === "Order Date") key = "orderDate";
    if (col === "Customer") key = "customer";
    if (col === "Status") key = "status";
    if (col === "City") key = "city";
    if (col === "Amount") key = "amount";
    if (col === "Items") key = "items";
    if (col === "Channel") key = "channel";
    if (col === "ID") key = "id";

    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc"
    }));
  };

  const statusColor = (status) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Shipped": return "bg-blue-100 text-blue-800";
      case "Delivered": return "bg-green-100 text-green-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      case "Processing": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className={darkMode ? "dark bg-gray-900 min-h-screen p-6 space-y-10" : "bg-gray-50 min-h-screen p-6 space-y-10"}>

      {/* Toolbar */}
      <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
        <h1 className="text-xl font-bold">📊 Dashboard</h1>
        <div className="flex gap-3 items-center">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
            {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
          </button>
        </div>
      </div>

      {/* Filters Above Stats */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow flex flex-wrap gap-4 items-center sticky top-0 z-10">
        <input type="text" placeholder="🔍 Search customer..." value={search}
          className="px-4 py-2 w-64 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
          onChange={(e) => setSearch(e.target.value)} />
        <select value={status}
          className="px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
          onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Processing">Processing</option>
        </select>
        <select value={city}
          className="px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
          onChange={(e) => setCity(e.target.value)}>
          <option value="">All Cities</option>
          {[...new Set(sampleData.map((r) => r.city))].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="flex gap-2 items-center">
          <input type="date" className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
            value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <span className="text-gray-600 dark:text-gray-300">to</span>
          <input type="date" className="px-3 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
            value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </div>
        <button onClick={resetFilters}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm">
          <RotateCcw size={14}/> Reset
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[{ title: "Reports Generated", value: animatedReports, icon: <FileText />, color: "bg-blue-500" },
          { title: "Total Revenue", value: `₹${animatedRevenue}`, icon: <DollarSign />, color: "bg-green-500" },
          { title: "Active Users", value: animatedUsers, icon: <Users />, color: "bg-purple-500" }].map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.2 }}
            className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800 flex items-center gap-4">
            <div className={`${card.color} p-3 rounded-xl text-white`}>{card.icon}</div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{card.title}</p>
              <p className="text-2xl font-bold">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
          <h2 className="font-semibold mb-4">Revenue Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl shadow bg-white dark:bg-gray-800">
          <h2 className="font-semibold mb-4">User Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Report Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white">
          <h2 className="text-lg font-semibold">Recent Reports</h2>
          <div className="flex gap-2">
            <button onClick={() => setShowColumnSelector(!showColumnSelector)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 transition text-sm">
              ⚙️ Columns
            </button>
            <button onClick={exportCSV} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-sm">
              <Download size={14}/> CSV
            </button>
            <button onClick={exportExcel} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 transition text-sm">
              📊 Excel
            </button>
            <button onClick={exportPDF} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 transition text-sm">
              📄 PDF
            </button>
            <button onClick={printTable} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 transition text-sm">
              🖨 Print
            </button>
          </div>
        </div>

        {/* Column Selector */}
        {showColumnSelector && (
          <div className="bg-gray-100 dark:bg-gray-700 px-6 py-3 flex flex-wrap gap-4">
            {allColumns.map((col) => (
              <label key={col} className="flex items-center gap-2">
                <input type="checkbox" checked={visibleColumns.includes(col)} onChange={() => toggleColumn(col)} />
                <span>{col}</span>
              </label>
            ))}
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-t border-gray-200 dark:border-gray-600">
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
              <tr>
                {visibleColumns.map((col) => {
                  let key = col.replace(" ", "").toLowerCase();
                  if (col === "Order Date") key = "orderDate";
                  if (col === "Customer") key = "customer";
                  if (col === "Status") key = "status";
                  if (col === "City") key = "city";
                  if (col === "Amount") key = "amount";
                  if (col === "Items") key = "items";
                  if (col === "Channel") key = "channel";
                  if (col === "ID") key = "id";

                  const isActive = sortConfig.key === key;

                  return (
                    <th
                      key={col}
                      onClick={() => handleSort(col)}
                      title={`Click to sort by ${col}`}
                      className={`px-6 py-3 font-semibold cursor-pointer border-r dark:border-gray-600 select-none transition
                        ${isActive ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300" : "hover:bg-gray-200 dark:hover:bg-gray-600"}`}
                    >
                      <div className="flex items-center gap-1">
                        {col}
                        {isActive && (
                          <span className={`text-xs font-bold ${sortConfig.direction === "asc" ? "text-blue-600" : "text-red-600"}`}>
                            {sortConfig.direction === "asc" ? "▲" : "▼"}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {paginatedData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  {visibleColumns.map((col) => {
                    let cell;
                    switch (col) {
                      case "ID": cell = row.id; break;
                      case "Order Date": cell = row.orderDate; break;
                      case "Customer": cell = row.customer; break;
                      case "Status": cell = <span className={`px-2 py-1 rounded-lg text-xs font-medium ${statusColor(row.status)}`}>{row.status}</span>; break;
                      case "City": cell = row.city; break;
                      case "Amount": cell = `₹${row.amount}`; break;
                      case "Items": cell = row.items; break;
                      case "Channel": cell = row.channel; break;
                      default: cell = "";
                    }
                    return <td key={col} className="px-6 py-3 border-r dark:border-gray-600">{cell}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4 border-t dark:border-gray-700">
          <span className="text-sm text-gray-600 dark:text-gray-400">Page {currentPage} of {totalPages}</span>
          <div className="flex gap-2">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50">Prev</button>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
