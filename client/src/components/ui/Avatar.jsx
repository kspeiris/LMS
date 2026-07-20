import { cn } from "./utils.js";

const sizes = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
};

const tones = {
  brand: "bg-brand-100 text-brand-700",
  slate: "bg-slate-100 text-slate-600",
  emerald: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  rose: "bg-rose-100 text-rose-700",
  sky: "bg-sky-100 text-sky-700",
};

function initials(name) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

export default function Avatar({ name, src, size = "md", tone = "brand", className }) {
  const content = src ? (
    <img
      src={src}
      alt={name || "User"}
      className="w-full h-full object-cover"
    />
  ) : (
    <span className="font-semibold">{initials(name)}</span>
  );

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center overflow-hidden shrink-0 ring-1 ring-white/60",
        sizes[size],
        tones[tone],
        className
      )}
    >
      {content}
    </div>
  );
}
