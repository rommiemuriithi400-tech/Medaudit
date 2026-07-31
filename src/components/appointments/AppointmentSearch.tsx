import { Search, Filter } from "lucide-react";

const AppointmentSearch = () => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow">
      <div className="flex flex-col gap-4 md:flex-row">

        {/* Search */}
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search patient, doctor or appointment..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none focus:border-blue-500"
          />
        </div>

        {/* Filter */}
        <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 hover:bg-slate-100">
          <Filter size={20} />
          Filter
        </button>
      </div>
    </div>
  );
};

export default AppointmentSearch;