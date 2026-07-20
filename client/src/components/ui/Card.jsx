import { forwardRef } from "react";
import { cn } from "./utils.js";

const Card = forwardRef(function Card(
  { className, hover = false, children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "bg-white border border-slate-200 rounded-2xl shadow-card",
        hover &&
          "transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-brand-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

export default Card;
