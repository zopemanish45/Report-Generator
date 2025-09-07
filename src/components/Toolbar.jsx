


import { Download, FileSpreadsheet, FileText, Printer } from "lucide-react";
import { utils, writeFile } from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function Toolbar({ rows }) {
  // CSV / Excel Export
  const exportExcel = () => {
    const ws = utils.json_to_sheet(rows);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, "Reports");
    writeFile(wb, "reports.xlsx");
  };

  const exportCSV = () => {
    const ws = utils.json_to_sheet(rows);
    const csv = utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "reports.csv";
    link.click();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Reports", 14, 10);
    doc.autoTable({
      head: [Object.keys(rows[0])],
      body: rows.map((row) => Object.values(row)),
    });
    doc.save("reports.pdf");
  };

  const printTable = () => window.print();

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={exportCSV}
        className="flex items-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-sm shadow-sm transition"
      >
        <Download size={16} /> CSV
      </button>
      <button
        onClick={exportExcel}
        className="flex items-center gap-2 px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg text-sm shadow-sm transition"
      >
        <FileSpreadsheet size={16} /> Excel
      </button>
      <button
        onClick={exportPDF}
        className="flex items-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-sm shadow-sm transition"
      >
        <FileText size={16} /> PDF
      </button>
      <button
        onClick={printTable}
        className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm shadow-sm transition"
      >
        <Printer size={16} /> Print
      </button>
    </div>
  );
}
