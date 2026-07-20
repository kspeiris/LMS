import { forwardRef } from "react";
import { cn } from "./utils.js";

const fieldBase =
  "w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400";

export function Field({ label, hint, required, error, className, children }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
          {required && <span className="text-rose-500 ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs font-medium text-rose-600">{error}</p>
      ) : (
        hint && <p className="text-xs text-slate-400">{hint}</p>
      )}
    </div>
  );
}

export const Input = forwardRef(function Input(
  { className, leftIcon, ...props },
  ref
) {
  if (leftIcon) {
    return (
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          {leftIcon}
        </span>
        <input
          ref={ref}
          className={cn(fieldBase, "pl-10", className)}
          {...props}
        />
      </div>
    );
  }
  return (
    <input ref={ref} className={cn(fieldBase, className)} {...props} />
  );
});

export const Textarea = forwardRef(function Textarea(
  { className, rows = 3, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(fieldBase, "resize-none", className)}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select(
  { className, children, ...props },
  ref
) {
  return (
    <select
      ref={ref}
      className={cn(fieldBase, "appearance-none bg-white cursor-pointer pr-10", className)}
      {...props}
    >
      {children}
    </select>
  );
});
