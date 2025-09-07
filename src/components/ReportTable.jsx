
import { useState, useMemo } from "react";
import {
  ChevronUp,
  ChevronDown,
  Download,
  Printer,
  Eye,
  RotateCcw,
  Pencil,
  Check,
  X,
} from "lucide-react";

const exportCSV = (rows, columns) => {
  const header = columns.join(",");
  const csvRows = rows.map((row) =>
    columns.map((col) => `"${row[col]}"`).join(",")
  );
  const csvContent = [header, ...csvRows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "report.csv";
  link.click();
};

const exportPDF = async (rows, columns) => {
  const { jsPDF } = await import("jspdf");
  const autoTable = (await import("jspdf-autotable")).default;
  const doc = new jsPDF();
  doc.text("Generated Report", 14, 16);
  autoTable(doc, {
    head: [columns],
    body: rows.map((r) => columns.map((col) => r[col])),
    styles: { fontSize: 10 },
    startY: 22,
  });
  doc.save("report.pdf");
};

const printPreview = (rows, columns) => {
  const printWindow = window.open("", "_blank");
  const tableRows = rows
    .map(
      (row) =>
        `<tr>${columns.map((col) => `<td>${row[col]}</td>`).join("")}</tr>`
    )
    .join("");
  const tableHTML = `
    <html>
      <head>
        <title>Print Preview</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f4f4f4; }
          tr:nth-child(even) { background: #fafafa; }
        </style>
      </head>
      <body>
        <h2>Report Preview</h2>
        <table>
          <thead>
            <tr>${columns.map((col) => `<th>${col}</th>`).join("")}</tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
        <script>window.onload = () => window.print();</script>
      </body>
    </html>`;
  printWindow.document.write(tableHTML);
  printWindow.document.close();
};

export default function ReportTable({ rows: initialRows, onClearFilters }) {
  const [rows, setRows] = useState(initialRows);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleColumns, setVisibleColumns] = useState(
    rows.length > 0 ? Object.keys(rows[0]) : []
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCell, setEditingCell] = useState({ row: null, col: null });
  const [editValue, setEditValue] = useState("");

  const rowsPerPage = 8;
  if (!rows || rows.length === 0) {
    return <p className="text-center text-gray-500 py-8">No data available.</p>;
  }

  const columns = Object.keys(rows[0]);

  const handleSort = (col) => {
    let direction = "asc";
    if (sortConfig.key === col && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key: col, direction });
  };

  const sortedRows = useMemo(() => {
    let sortable = [...rows];
    if (sortConfig.key) {
      sortable.sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];
        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortable;
  }, [rows, sortConfig]);

  // Apply search filter
  const filteredRows = sortedRows.filter((row) =>
    visibleColumns.some((col) =>
      String(row[col]).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const paginatedRows = filteredRows.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Inline editing handlers
  const startEdit = (rowIndex, col) => {
    setEditingCell({ row: rowIndex, col });
    setEditValue(rows[rowIndex][col]);
  };

  const saveEdit = (rowIndex, col) => {
    const updated = [...rows];
    updated[rowIndex][col] = editValue;
    setRows(updated);
    setEditingCell({ row: null, col: null });
  };

  const cancelEdit = () => {
    setEditingCell({ row: null, col: null });
    setEditValue("");
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        {/* Search + Column Toggle */}
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div className="relative group">
            <button className="px-3 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
              <Eye size={16} className="inline mr-1" /> Columns
            </button>
            <div className="absolute hidden group-hover:block bg-white border rounded-lg shadow-lg mt-1 p-2 z-10">
              {columns.map((col) => (
                <label key={col} className="flex items-center gap-2 px-2 py-1">
                  <input
                    type="checkbox"
                    checked={visibleColumns.includes(col)}
                    onChange={() =>
                      setVisibleColumns((prev) =>
                        prev.includes(col)
                          ? prev.filter((c) => c !== col)
                          : [...prev, col]
                      )
                    }
                  />
                  <span className="text-sm">{col}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Export + Clear */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => exportCSV(filteredRows, visibleColumns)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            <Download size={16} className="inline mr-1" /> CSV
          </button>
          <button
            onClick={() => exportPDF(filteredRows, visibleColumns)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            <Download size={16} className="inline mr-1" /> PDF
          </button>
          <button
            onClick={() => printPreview(filteredRows, visibleColumns)}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
          >
            <Printer size={16} className="inline mr-1" /> Print
          </button>
          {onClearFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              <RotateCcw size={16} className="inline mr-1" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-white sticky top-0 shadow-sm">
            <tr>
              {visibleColumns.map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="text-left px-4 py-2 font-semibold text-gray-700 cursor-pointer"
                >
                  <div className="flex items-center gap-1">
                    {col.toUpperCase()}
                    {sortConfig.key === col &&
                      (sortConfig.direction === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      ))}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-blue-50 transition-colors even:bg-gray-50"
              >
                {visibleColumns.map((col) => (
                  <td key={col} className="px-4 py-2 border-t">
                    {editingCell.row === rowIndex &&
                    editingCell.col === col ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="px-2 py-1 border rounded"
                        />
                        <button
                          onClick={() => saveEdit(rowIndex, col)}
                          className="text-green-600"
                        >
                          <Check size={16} />
                        </button>
                        <button onClick={cancelEdit} className="text-red-500">
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div
                        className="flex items-center justify-between group cursor-pointer"
                        onDoubleClick={() => startEdit(rowIndex, col)}
                      >
                        <span>{row[col]}</span>
                        <Pencil
                          size={14}
                          className="opacity-0 group-hover:opacity-100 text-gray-400"
                        />
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-600">
          Showing {(currentPage - 1) * rowsPerPage + 1}–
          {Math.min(currentPage * rowsPerPage, filteredRows.length)} of{" "}
          {filteredRows.length}
        </span>
        <div className="flex gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`px-3 py-1 rounded-lg ${
                num === currentPage
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}






