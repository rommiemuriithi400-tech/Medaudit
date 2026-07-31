import { CalendarPlus } from "lucide-react";

import AppointmentStats from "../../components/appointments/AppointmentStats";
import AppointmentSearch from "../../components/appointments/AppointmentSearch";
import AppointmentTable from "../../components/appointments/AppointmentTable";

const Appointments = () => {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Appointments
          </h1>

          <p className="mt-2 text-slate-500">
            Manage bookings, consultations and patient schedules.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          <CalendarPlus size={20} />
          Book Appointment
        </button>

      </div>

      <AppointmentStats />

      <AppointmentSearch />

      <AppointmentTable />

    </div>
  );
};

export default Appointments;