import { cn } from "./utils.js";

export default function Table({ children, className }) {
  return (
    <div
      className={cn(
        "bg-white border border-slate-200 rounded-2xl shadow-card overflow-hidden",
        className
      )}
    >
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-sm">{children}</table>
      </div>
    </div>
  );
}

export function THead({ children }) {
  return (
    <thead className="bg-slate-50/80 border-b border-slate-200">
      <tr>{children}</tr>
    </thead>
  );
}

export function Th({ children, className }) {
  return (
    <th
      className={cn(
        "text-left py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap",
        className
      )}
    >
      {children}
    </th>
  );
}

export function TBody({ children }) {
  return <tbody className="divide-y divide-slate-100">{children}</tbody>;
}

export function Td({ children, className }) {
  return (
    <td className={cn("py-4 px-5 align-middle text-slate-700", className)}>
      {children}
    </td>
  );
}

export function TFoot({ children }) {
  return (
    <tfoot className="bg-slate-50/60 border-t border-slate-200">
      <tr>{children}</tr>
    </tfoot>
  );
}
