// import React from 'react'
// import { Eye, EyeOff } from 'lucide-react'


// export default function ColumnVisibilityMenu({ columns, onToggle }) {
// return (
// <div className="p-3 rounded-xl border bg-white shadow-soft w-64">
// <div className="text-sm font-medium mb-2">Columns</div>
// <div className="space-y-1 max-h-64 overflow-auto pr-1">
// {columns.map(col => (
// <label key={col.id} className="flex items-center justify-between text-sm py-1">
// <span className="truncate">{col.header}</span>
// <button
// type="button"
// onClick={()=>onToggle(col.id)}
// className="ml-2 p-1 rounded-lg border bg-white hover:bg-slate-50">
// {col.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
// </button>
// </label>
// ))}
