import { cn } from "./utils.js";

const variants = {
  neutral: "bg-slate-100 text-slate-600",
  primary: "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100",
  success: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-100",
  warning: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-100",
  danger: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-100",
  info: "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-100",
};

const dotColors = {
  neutral: "bg-slate-400",
  primary: "bg-brand-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  info: "bg-sky-500",
};

export default function Badge({
  variant = "neutral",
  dot = false,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full", dotColors[variant])} />
      )}
      {children}
    </span>
  );
}
