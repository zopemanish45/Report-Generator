// src/utils.js

// ✅ Merge class names utility (for conditional Tailwind classes)
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value) {
  if (typeof value !== "number") return value;
  return `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
