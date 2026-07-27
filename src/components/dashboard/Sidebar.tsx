import { NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { navigation } from "../../data/navigation";

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-200 bg-slate-900 text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-slate-800 p-6">
        <ShieldCheck size={36} className="text-blue-400" />

        <div>
          <h1 className="text-xl font-bold">MedAudit</h1>
          <p className="text-sm text-slate-400">
            Hospital Management System
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <div key={group.section} className="mb-8">
            <h2 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {group.section}
            </h2>

            <div className="space-y-2">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.title}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={20} />

                    <span>{item.title}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Logged-in User */}
      <div className="border-t border-slate-800 p-6">
        <p className="text-sm font-semibold">Dr. John Doe</p>
        <p className="text-xs text-slate-400">
          Hospital Administrator
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
