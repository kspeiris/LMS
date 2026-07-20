import { cn } from "./utils.js";

const accents = {
  brand: "from-brand-500/15 to-blue-500/10 text-brand-600",
  emerald: "from-emerald-500/15 to-teal-500/10 text-emerald-600",
  amber: "from-amber-500/15 to-orange-500/10 text-amber-600",
  rose: "from-rose-500/15 to-pink-500/10 text-rose-600",
  sky: "from-sky-500/15 to-cyan-500/10 text-sky-600",
  slate: "from-slate-500/15 to-slate-400/10 text-slate-600",
};

export default function StatCard({
  label,
  value,
  icon,
  accent = "brand",
  hint,
  trend,
  className,
}) {
  return (
    <div
      className={cn(
        "bg-white border border-slate-200 rounded-2xl shadow-card p-5 flex items-center gap-4 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5",
        className
      )}
    >
      {icon && (
        <div
          className={cn(
            "w-12 h-12 rounded-2xl bg-gradient-to-tr flex items-center justify-center text-2xl shrink-0 shadow-sm",
            accents[accent]
          )}
        >
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </div>
        <div className="text-2xl font-extrabold text-slate-900 leading-tight mt-0.5 truncate">
          {value}
        </div>
        {(hint || trend) && (
          <div className="text-xs text-slate-400 mt-0.5 truncate">{trend || hint}</div>
        )}
      </div>
    </div>
  );
}
