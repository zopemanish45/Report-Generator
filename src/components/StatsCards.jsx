import React from "react";
import { TrendingUp, Package, Truck, CheckCircle2 } from "lucide-react";

// Inline currency formatter
const formatCurrency = (value) => {
  if (typeof value !== "number") return value;
  return `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export default function StatsCards({ rows = [] }) {
  const totalRevenue = rows.reduce((s, r) => s + (r.amount || 0), 0);
  const totalOrders = rows.length;
  const delivered = rows.filter((r) => r.status === "Delivered").length;
  const shipped = rows.filter((r) => r.status === "Shipped").length;

  const cards = [
    { label: "Revenue", value: formatCurrency(totalRevenue), icon: TrendingUp },
    { label: "Orders", value: totalOrders, icon: Package },
    { label: "Delivered", value: delivered, icon: CheckCircle2 },
    { label: "Shipped", value: shipped, icon: Truck },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="glass shadow-soft rounded-2xl p-4 flex items-center gap-3 bg-white"
        >
          <div className="p-3 rounded-xl bg-gray-100 shadow">
            <Icon className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <div className="text-slate-500 text-sm">{label}</div>
            <div className="text-xl font-semibold">{value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
