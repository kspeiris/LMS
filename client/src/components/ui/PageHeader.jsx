import { cn } from "./utils.js";

export default function PageHeader({
  title,
  description,
  eyebrow,
  icon,
  actions,
  className,
}) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8",
        className
      )}
    >
      <div className="space-y-1.5">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            {eyebrow}
          </span>
        )}
        <div className="flex items-center gap-3">
          {icon && (
            <div className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 ring-1 ring-inset ring-brand-100">
              {icon}
            </div>
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h1>
            {description && (
              <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0 flex-wrap">{actions}</div>}
    </header>
  );
}
