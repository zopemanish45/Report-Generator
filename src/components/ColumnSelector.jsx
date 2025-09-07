
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ColumnSelector({ columns, setColumns }) {
  const [open, setOpen] = useState(false);

  const toggleColumn = (id) => {
    setColumns(
      columns.map((col) =>
        col.id === id ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const showAll = () => {
    setColumns(columns.map((col) => ({ ...col, visible: true })));
  };

  const hideAll = () => {
    setColumns(columns.map((col) => ({ ...col, visible: false })));
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 bg-white shadow rounded-lg hover:bg-gray-50"
      >
        Column Visibility <ChevronDown size={18} />
      </button>

      {open && (
        <div className="absolute mt-2 w-56 bg-white border rounded-lg shadow-lg z-50 p-3 space-y-2">
          <div className="flex justify-between text-sm font-medium text-gray-600">
            <button
              onClick={showAll}
              className="text-blue-600 hover:underline"
            >
              Show All
            </button>
            <button
              onClick={hideAll}
              className="text-red-600 hover:underline"
            >
              Hide All
            </button>
          </div>
          <div className="border-t my-2" />
          <div className="max-h-48 overflow-y-auto space-y-1">
            {columns.map((col) => (
              <label
                key={col.id}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <input
                  type="checkbox"
                  checked={col.visible}
                  onChange={() => toggleColumn(col.id)}
                  className="h-4 w-4"
                />
                <span>{col.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
