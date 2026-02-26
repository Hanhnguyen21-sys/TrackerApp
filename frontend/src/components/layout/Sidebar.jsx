import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutGrid, Sparkles, ChevronDown, User } from "lucide-react";

const NavItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      [
        "group w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition",
        isActive
          ? "bg-slate-800/70 text-sky-300"
          : "text-white/80 hover:bg-white/5 hover:text-white",
      ].join(" ")
    }
  >
    {({ isActive }) => (
      <>
        <Icon
          size={18}
          className={
            isActive
              ? "text-sky-300"
              : "text-white/60 group-hover:text-white/80"
          }
        />
        <span className="text-lg font-semibold">{label}</span>
      </>
    )}
  </NavLink>
);

export default function Sidebar() {
  return (
    <aside className="w-[300px] sticky top-0 self-start h-screen bg-zinc-950 text-white px-3 py-4">
      {/* Top nav */}
      <div className="space-y-2">
        <NavItem to="/" icon={LayoutGrid} label="Home" />
        <NavItem to="/Personal" icon={User} label="Personal Workspace" />
        <NavItem to="/Shared" icon={Sparkles} label="Shared" />
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-white/10" />

      {/* Workspace section */}
      <div className="px-2">
        <p className="text-white/50 font-semibold text-sm mb-3"></p>

        <button
          className="
            w-full flex items-center gap-3
            px-2 py-2 rounded-xl
            hover:bg-white/5 transition
            text-left
          "
        >
          {/* Workspace avatar */}
          <div className="h-10 w-10 rounded-xl bg-gradient-to-b from-emerald-400 to-emerald-800 flex items-center justify-center font-bold">
            N
          </div>

          {/* Workspace name */}
          <div className="flex-1">
            <div className="text-white/90 font-semibold leading-snug">
              project 1
            </div>
          </div>

          <ChevronDown className="text-white/60" size={18} />
        </button>
      </div>
    </aside>
  );
}
