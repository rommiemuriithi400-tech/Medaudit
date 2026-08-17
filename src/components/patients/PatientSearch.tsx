import { Filter, Search, X } from "lucide-react";

type Props = {
  searchTerm: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

const PatientSearch = ({
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: Props) => {
  const handleClear = () => {
    onSearchChange("");
    onStatusChange("All");
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow">

      <div className="flex flex-col gap-4 lg:flex-row">

        {/* Search */}
        <div className="relative flex-1">

          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) =>
              onSearchChange(e.target.value)
            }
            placeholder="Search patient, ID, phone, national ID or insurance..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-10 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              title="Clear search"
            >
              <X size={18} />
            </button>
          )}

        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-4">
            <Filter
              size={18}
              className="text-slate-500"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                onStatusChange(e.target.value)
              }
              className="bg-transparent py-3 outline-none"
            >
              <option value="All">
                All Patients
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Discharged">
                Discharged
              </option>
            </select>

          </div>

          {(searchTerm || statusFilter !== "All") && (
            <button
              type="button"
              onClick={handleClear}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Clear
            </button>
          )}

        </div>

      </div>

    </div>
  );
};

export default PatientSearch;