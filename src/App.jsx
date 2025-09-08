
// import { useState, useMemo } from "react";
// import StatsCards from "./components/StatsCards";
// import FilterForm from "./components/FilterForm";
// import ReportTable from "./components/ReportTable";
// import ColumnSelector from "./components/ColumnSelector";
// import Toolbar from "./components/Toolbar";
// import jsonData from "./data/sample.json";
// import "./App.css"
// const initialColumns = [
//   { id: "id", label: "ID", visible: true },
//   { id: "customer", label: "Customer", visible: true },
//   { id: "city", label: "City", visible: true },
//   { id: "status", label: "Status", visible: true },
//   { id: "amount", label: "Amount", visible: true },
//   { id: "orderDate", label: "Order Date", visible: true }
// ];

// export default function App() {
//   const [filters, setFilters] = useState({
//     customer: "",
//     city: "",
//     status: "",
//     minAmount: "",
//     maxAmount: "",
//     from: "",
//     to: ""
//   });

//   const [columns, setColumns] = useState(initialColumns);

//   // Apply filters to rows
//   const filteredRows = useMemo(() => {
//     return jsonData.filter(row => {
//       if (filters.customer && !row.customer.toLowerCase().includes(filters.customer.toLowerCase())) return false;
//       if (filters.city && !row.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
//       if (filters.status && row.status !== filters.status) return false;
//       if (filters.minAmount && row.amount < Number(filters.minAmount)) return false;
//       if (filters.maxAmount && row.amount > Number(filters.maxAmount)) return false;
//       if (filters.from && new Date(row.orderDate) < new Date(filters.from)) return false;
//       if (filters.to && new Date(row.orderDate) > new Date(filters.to)) return false;
//       return true;
//     });
//   }, [filters]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6 space-y-6">
//       <h1 className="text-3xl font-bold text-gray-800">Dynamic Reporting Dashboard</h1>

//       <StatsCards rows={filteredRows} />

//       <FilterForm
//         initial={filters}
//         onApply={setFilters}
//         onReset={() =>
//           setFilters({
//             customer: "",
//             city: "",
//             status: "",
//             minAmount: "",
//             maxAmount: "",
//             from: "",
//             to: ""
//           })
//         }
//       />

//       <Toolbar rows={filteredRows} columns={columns} />

//       <ColumnSelector columns={columns} setColumns={setColumns} />

//       <ReportTable rows={filteredRows} columns={columns} />
//     </div>
//   );
// }
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />  
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
