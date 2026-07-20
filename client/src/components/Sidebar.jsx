import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  LogOut,
  X,
  ShieldCheck,
} from "lucide-react";
import { cn } from "./ui/utils.js";
import { useAuth } from "../auth/AuthContext.jsx";
import { NAV } from "../nav.js";

function NavItems({ onNavigate, onCloseMobile }) {
  const { can } = useAuth();
  const items = NAV.filter((item) => !item.perm || can(item.perm));

  return (
    <nav className="flex-1 space-y-1 overflow-y-auto pr-1 custom-scrollbar">
      {items.map(({ to, label, icon: Icon, perm }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "group flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium",
              isActive
                ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            )
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                size={19}
                className={cn(
                  "shrink-0 transition-colors",
                  isActive
                    ? "text-white"
                    : "text-slate-500 group-hover:text-brand-300"
                )}
              />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

function Brand({ showName = true }) {
  return (
    <div className="flex items-center gap-3 px-2 mb-7">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center shadow-lg shadow-brand-600/30">
        <GraduationCap className="text-white" size={22} />
      </div>
      {showName && (
        <div className="leading-none">
          <span className="block text-base font-bold text-white tracking-tight">
            CorpLMS
          </span>
          <span className="block text-[11px] text-slate-500 font-medium">
            Learning Platform
          </span>
        </div>
      )}
    </div>
  );
}

function UserFooter({ user, onSignOut }) {
  const { role } = useAuth();
  return (
    <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-1">
      <div className="flex items-center gap-3 px-2 py-1">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
          {(user?.name || "U").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-200 truncate">
            {user?.name}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-500 capitalize tracking-wide">
            <ShieldCheck size={11} className="text-brand-400" />
            {role || user?.role}
          </div>
        </div>
      </div>
      <button
        onClick={onSignOut}
        className="mt-1 flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all duration-200 text-sm font-medium"
      >
        <LogOut size={18} />
        <span>Sign out</span>
      </button>
    </div>
  );
}

export default function Sidebar({ user, onSignOut, mobileOpen, setMobileOpen }) {
  return (
    <>
      <aside className="hidden lg:flex w-72 shrink-0 bg-slate-900 flex-col h-screen sticky top-0 p-5 border-r border-slate-800/80 select-none">
        <Brand />
        <NavItems />
        <UserFooter user={user} onSignOut={onSignOut} />
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-72 bg-slate-900 flex flex-col p-5 border-r border-slate-800 select-none animate-slideDown">
            <div className="flex items-center justify-between mb-2">
              <Brand />
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <NavItems onNavigate={() => setMobileOpen(false)} />
            <UserFooter user={user} onSignOut={onSignOut} />
          </aside>
        </div>
      )}
    </>
  );
}
