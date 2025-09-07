// import * as React from "react";
// import { cn } from "../../utils"; // ✅ point to your utils.js

// export const Button = React.forwardRef(
//   ({ className, variant = "default", size = "md", ...props }, ref) => {
//     const baseStyles =
//       "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

//     const variants = {
//       default: "bg-blue-600 text-white hover:bg-blue-700",
//       outline: "border border-gray-300 bg-white hover:bg-gray-100 text-gray-900",
//       ghost: "hover:bg-gray-100 text-gray-900",
//     };

//     const sizes = {
//       sm: "px-3 py-1.5 text-sm",
//       md: "px-4 py-2 text-base",
//       lg: "px-6 py-3 text-lg",
//     };

//     return (
//       <button
//         ref={ref}
//         className={cn(baseStyles, variants[variant], sizes[size], className)}
//         {...props}
//       />
//     );
//   }
// );

// Button.displayName = "Button";
export function Button({
  children,
  onClick,
  className = "",
  type = "button",
  variant = "primary",
}) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition focus:outline-none focus:ring-2";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300",
    secondary: "bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-400",
    danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-300",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
