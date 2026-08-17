import { Filter, Search, X } from "lucide-react";
import { useState } from "react";

import type { Appointment } from "../../types/appointment";

type Props = {
  appointments: Appointment[];
  onFilter: (appointments: Appointment[]) => void;
};

const AppointmentSearch = ({
  appointments,
  onFilter,
}: Props) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    Appointment["status"] | "All"
  >("All");

  const filterAppointments = (
    searchValue: string,
    statusValue: Appointment["status"] | "All"
  ) => {
    const search = searchValue.toLowerCase().trim();

    const results = appointments.filter((appointment) => {
      const matchesSearch =
        appointment.id.toLowerCase().includes(search) ||
        appointment.patient.toLowerCase().includes(search) ||
        appointment.doctor.toLowerCase().includes(search) ||
        appointment.department.toLowerCase().includes(search);

      const matchesStatus =
        statusValue === "All" ||
        appointment.status === statusValue;

      return matchesSearch && matchesStatus;
    });

    onFilter(results);
  };

  const handleSearchChange = (
    value: string
  ) => {
    setSearchTerm(value);

    filterAppointments(
      value,
      statusFilter
    );
  };

  const handleStatusChange = (
    value: Appointment["status"] | "All"
  ) => {
    setStatusFilter(value);

    filterAppointments(
      searchTerm,
      value
    );
  };

  const handleClear = () => {
    setSearchTerm("");
    setStatusFilter("All");
    onFilter(appointments);
  };

  const hasFilters =
    searchTerm.trim() !== "" ||
    statusFilter !== "All";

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
            onChange={(event) =>
              handleSearchChange(
                event.target.value
              )
            }
            placeholder="Search patient, doctor, department or appointment..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        {/* Status Filter */}

        <div className="relative">

          <Filter
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={statusFilter}
            onChange={(event) =>
              handleStatusChange(
                event.target.value as
                  | Appointment["status"]
                  | "All"
              )
            }
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:w-52"
          >
            <option value="All">
              All Statuses
            </option>

            <option value="Confirmed">
              Confirmed
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Waiting">
              Waiting
            </option>

            <option value="Completed">
              Completed
            </option>

            <option value="Cancelled">
              Cancelled
            </option>

            <option value="No Show">
              No Show
            </option>
          </select>

        </div>

        {/* Clear */}

        {hasFilters && (
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            <X size={18} />
            Clear
          </button>
        )}

      </div>

      {/* Search information */}

      <div className="mt-4 text-sm text-slate-500">
        Search by patient, doctor, department or appointment ID.
      </div>

    </div>
  );
};

export default AppointmentSearch;