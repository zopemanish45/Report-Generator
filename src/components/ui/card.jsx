// export function Card({ children, className = "" }) {
//   return (
//     <div className={`rounded-xl border bg-white shadow p-4 ${className}`}>
//       {children}
//     </div>
//   );
// }

// export function CardHeader({ children, className = "" }) {
//   return <div className={`mb-2 font-semibold ${className}`}>{children}</div>;
// }

// export function CardTitle({ children, className = "" }) {
//   return <h2 className={`text-lg font-bold ${className}`}>{children}</h2>;
// }

// export function CardContent({ children, className = "" }) {
//   return <div className={`text-sm text-gray-700 ${className}`}>{children}</div>;
// }
export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-xl border bg-white shadow-md p-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`mb-3 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return <h2 className={`text-lg font-bold text-gray-800 ${className}`}>{children}</h2>;
}

export function CardContent({ children, className = "" }) {
  return <div className={`text-sm text-gray-600 ${className}`}>{children}</div>;
}
