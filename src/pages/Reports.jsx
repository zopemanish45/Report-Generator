// import { useState, useEffect } from "react";
// import Toolbar from "../components/Toolbar";
// import FilterForm from "../components/FilterForm";
// import ReportTable from "../components/ReportTable";
// import sampleData from "../data/sample.json";

// export default function Reports() {
//   const [rows, setRows] = useState(sampleData);
//   const [filters, setFilters] = useState({});
//   const [savedViews, setSavedViews] = useState([]);

//   // columns as objects with `visible` flag
//   const initialColumns =
//     sampleData.length > 0
//       ? Object.keys(sampleData[0]).map((key) => ({
//           id: key,
//           label: key
//             .replace(/([A-Z])/g, " $1")
//             .replace(/^./, (s) => s.toUpperCase()),
//           visible: true,
//         }))
//       : [];

//   const [columns, setColumns] = useState(initialColumns);

//   // load saved views
//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("savedViews") || "[]");
//     setSavedViews(stored);
//   }, []);

//   // robust applyFilters (handles strings, numbers, dates)
//   const applyFilters = (data, appliedFilters = {}) => {
//     let filtered = Array.isArray(data) ? [...data] : [];

//     const {
//       customer,
//       city,
//       status,
//       minAmount,
//       maxAmount,
//       from: fromDate,
//       to: toDate,
//     } = appliedFilters;

//     if (customer && customer.trim()) {
//       const q = customer.trim().toLowerCase();
//       filtered = filtered.filter((r) =>
//         String(r.customer ?? "").toLowerCase().includes(q)
//       );
//     }

//     if (city && city !== "All") {
//       filtered = filtered.filter((r) => String(r.city ?? "") === String(city));
//     }

//     if (status && status !== "All") {
//       filtered = filtered.filter((r) => String(r.status ?? "") === String(status));
//     }

//     if (minAmount !== undefined && minAmount !== "" && !isNaN(minAmount)) {
//       const min = Number(minAmount);
//       filtered = filtered.filter((r) => Number(r.amount ?? 0) >= min);
//     }

//     if (maxAmount !== undefined && maxAmount !== "" && !isNaN(maxAmount)) {
//       const max = Number(maxAmount);
//       filtered = filtered.filter((r) => Number(r.amount ?? 0) <= max);
//     }

//     if (fromDate) {
//       const from = new Date(fromDate);
//       filtered = filtered.filter((r) => new Date(r.orderDate) >= from);
//     }

//     if (toDate) {
//       // include entire day for `to` by setting time to end of day
//       const to = new Date(toDate);
//       to.setHours(23, 59, 59, 999);
//       filtered = filtered.filter((r) => new Date(r.orderDate) <= to);
//     }

//     return filtered;
//   };

//   const handleFilter = (appliedFilters) => {
//     setFilters(appliedFilters || {});
//     setRows(applyFilters(sampleData, appliedFilters || {}));
//   };

//   const clearFilters = () => {
//     setFilters({});
//     setRows(sampleData);
//   };

//   const saveView = () => {
//     const viewName = prompt("Enter a name for this view:");
//     if (!viewName) return;
//     const newView = { name: viewName, filters, columns };
//     const updated = [...savedViews, newView];
//     setSavedViews(updated);
//     localStorage.setItem("savedViews", JSON.stringify(updated));
//     alert(`View "${viewName}" saved!`);
//   };

//   const loadView = (view) => {
//     if (!view) return;
//     setFilters(view.filters || {});
//     setColumns(view.columns || initialColumns);
//     setRows(applyFilters(sampleData, view.filters || {}));
//   };

//   const deleteView = (name) => {
//     const updated = savedViews.filter((v) => v.name !== name);
//     setSavedViews(updated);
//     localStorage.setItem("savedViews", JSON.stringify(updated));
//   };

//   return (
//     <div className="p-6 space-y-6">
//       {/* header / toolbar area */}
//       <div className="flex items-center justify-between gap-4">
//         <Toolbar rows={rows} />

//         <div className="flex items-center gap-3">
//           <button
//             onClick={saveView}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//           >
//             Save View
//           </button>

//           {savedViews.length > 0 && (
//             <select
//               className="border px-3 py-2 rounded-lg"
//               onChange={(e) => {
//                 const v = savedViews.find((vv) => vv.name === e.target.value);
//                 if (v) loadView(v);
//               }}
//             >
//               <option value="">Load View</option>
//               {savedViews.map((sv) => (
//                 <option key={sv.name} value={sv.name}>
//                   {sv.name}
//                 </option>
//               ))}
//             </select>
//           )}
//         </div>
//       </div>

//       {/* Filters: FilterForm will call `handleFilter` on submit */}
//       <FilterForm rows={sampleData} filters={filters} onFilter={handleFilter} onReset={clearFilters} />

//       {/* Table */}
//       <ReportTable
//         rows={rows}
//         columns={columns}
//         setColumns={setColumns}
//         onClearFilters={clearFilters}
//       />

//       {/* Saved views list */}
//       {savedViews.length > 0 && (
//         <div className="mt-4">
//           <h3 className="font-semibold">Saved Views</h3>
//           <ul className="mt-2 space-y-2">
//             {savedViews.map((v) => (
//               <li key={v.name} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
//                 <span>{v.name}</span>
//                 <div className="flex gap-2">
//                   <button
//                     onClick={() => loadView(v)}
//                     className="text-sm px-2 py-1 border rounded"
//                   >
//                     Load
//                   </button>
//                   <button
//                     onClick={() => deleteView(v.name)}
//                     className="text-sm px-2 py-1 text-red-500 border rounded"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/Reports.jsx
