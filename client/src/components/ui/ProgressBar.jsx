import { cn } from "./utils.js";

export default function ProgressBar({
  value = 0,
  variant = "brand",
  size = "md",
  showLabel = false,
  className,
}) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const heights = { sm: "h-1.5", md: "h-2", lg: "h-3" };
  const fills = {
    brand: "from-brand-500 to-blue-500",
    emerald: "from-emerald-500 to-teal-500",
    amber: "from-amber-500 to-orange-500",
    rose: "from-rose-500 to-pink-500",
    sky: "from-sky-500 to-cyan-500",
  };

  return (
    <div className={cn("flex items-center gap-3 w-full", className)}>
      <div
        className={cn(
          "flex-1 bg-slate-100 rounded-full overflow-hidden",
          heights[size]
        )}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={cn(
            "h-full bg-gradient-to-r rounded-full transition-all duration-700 ease-out",
            fills[variant]
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-semibold text-slate-600 tabular-nums w-9 text-right">
          {clamped}%
        </span>
      )}
    </div>
  );
}
