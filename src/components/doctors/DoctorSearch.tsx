import { Search, Filter, X } from "lucide-react";

type Props = {
  searchTerm: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

const DoctorSearch = ({
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: Props) => {
  const hasFilters =
    searchTerm.trim() !== "" ||
    statusFilter !== "All";

  const clearFilters = () => {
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
            placeholder="Search doctor, specialty, department..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        {/* Status Filter */}

        <div className="flex items-center gap-3">

          <div className="relative">

            <Filter
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                onStatusChange(e.target.value)
              }
              className="appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">
                All Status
              </option>

              <option value="Available">
                Available
              </option>

              <option value="On Duty">
                On Duty
              </option>

              <option value="Off Duty">
                Off Duty
              </option>

              <option value="On Leave">
                On Leave
              </option>
            </select>

          </div>

          {/* Clear */}

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              <X size={17} />
              Clear
            </button>
          )}

        </div>

      </div>

      {/* Active Filter Information */}

      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">

          <span className="text-sm text-slate-500">
            Active filters:
          </span>

          {searchTerm.trim() && (
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              Search: {searchTerm}
            </span>
          )}

          {statusFilter !== "All" && (
            <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700">
              Status: {statusFilter}
            </span>
          )}

        </div>
      )}

    </div>
  );
};

export default DoctorSearch;