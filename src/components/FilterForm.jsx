
import { useState } from "react";

export default function FilterForm({ rows, onFilter }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  // Collect unique status values dynamically
  const statusOptions = [...new Set(rows.map((r) => r.status))];

  const handleFilter = () => {
    let filtered = rows;

    if (status !== "all") {
      filtered = filtered.filter((r) => r.status === status);
    }

    if (search.trim() !== "") {
      const lower = search.toLowerCase();
      filtered = filtered.filter((r) =>
        Object.values(r).some((v) =>
          String(v).toLowerCase().includes(lower)
        )
      );
    }

    onFilter(filtered);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          handleFilter();
        }}
        className="px-3 py-2 border rounded-lg shadow-sm text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Status Dropdown */}
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          handleFilter();
        }}
        className="px-3 py-2 border rounded-lg shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="all">All Status</option>
        {statusOptions.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

   
      <button
        onClick={handleFilter}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
      >
        Apply
      </button>
    </div>
  );
}
