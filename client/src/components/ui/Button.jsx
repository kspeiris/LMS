import { forwardRef } from "react";
import { cn } from "./utils.js";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap";

const variants = {
  primary:
    "bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white shadow-sm shadow-brand-600/20",
  gradient:
    "bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 text-white shadow-lg shadow-brand-600/25",
  secondary:
    "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-sm",
  outline:
    "border border-brand-200 text-brand-700 hover:bg-brand-50 bg-transparent",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-transparent",
  danger:
    "bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white shadow-sm shadow-rose-600/20",
  success:
    "bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base",
  icon: "p-2",
};

const Button = forwardRef(function Button(
  { variant = "primary", size = "md", className, as: Tag = "button", ...props },
  ref
) {
  return (
    <Tag
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
});

export default Button;
