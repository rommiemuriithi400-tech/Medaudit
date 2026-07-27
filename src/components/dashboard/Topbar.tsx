import {
  Bell,
  Search,
  UserCircle2,
  Settings,
} from "lucide-react";

const Topbar = () => {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">
      {/* Search */}
      <div className="relative w-96">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Search patients, claims, audit logs..."
          className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        <button className="relative rounded-xl p-2 hover:bg-slate-100">
          <Bell size={22} />

          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
        </button>

        <button className="rounded-xl p-2 hover:bg-slate-100">
          <Settings size={22} />
        </button>

        <div className="flex items-center gap-3">
          <UserCircle2
            size={42}
            className="text-blue-600"
          />

          <div>
            <h4 className="font-semibold">
              Dr. John Doe
            </h4>

            <p className="text-sm text-slate-500">
              Hospital Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;