import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutGrid, Sparkles, ChevronDown, User, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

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
          className={isActive ? "text-sky-300" : "text-white/60 group-hover:text-white/80"}
        />
        <span className="text-lg font-semibold">{label}</span>
      </>
    )}
  </NavLink>
);

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "?";

  return (
    <aside className="w-[300px] sticky top-0 self-start h-screen bg-zinc-950 text-white px-3 py-4 flex flex-col">
      <div className="space-y-2">
        <NavItem to="/" icon={LayoutGrid} label="Home" />
        <NavItem to="/personal" icon={User} label="Personal Workspace" />
        <NavItem to="/shared" icon={Sparkles} label="Shared" />
      </div>

      <div className="my-6 border-t border-white/10" />

      <div className="px-2">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-b from-emerald-400 to-emerald-800 flex items-center justify-center font-bold text-white">
            {initial}
          </div>
          <div className="flex-1">
            <div className="text-white/90 font-semibold leading-snug">{user?.name || "User"}</div>
            {user?.role === "admin" && (
              <span className="text-xs text-sky-400 font-medium">Admin</span>
            )}
          </div>
          <ChevronDown className="text-white/60" size={18} />
        </div>
      </div>

      <div className="mt-auto px-2">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-white/70 hover:bg-white/5 hover:text-red-400 transition"
        >
          <LogOut size={18} />
          <span className="font-semibold">Logout</span>
        </button>
      </div>
    </aside>
  );
}
