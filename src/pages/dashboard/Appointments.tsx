import { useState } from "react";
import { CalendarPlus } from "lucide-react";

import type { Appointment } from "../../types/appointment";

import { appointments as initialAppointments } from "../../data/appointments";

import AppointmentStats from "../../components/appointments/AppointmentStats";
import AppointmentSearch from "../../components/appointments/AppointmentSearch";
import AppointmentTable from "../../components/appointments/AppointmentTable";
import BookAppointmentModal from "../../components/appointments/BookAppointmentModal";

const Appointments = () => {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddAppointment = (appointment: Appointment) => {
    setAppointments((prev) => [...prev, appointment]);
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.filter((appointment) => appointment.id !== id)
    );
  };

  const handleUpdateAppointment = (updatedAppointment: Appointment) => {
    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === updatedAppointment.id
          ? updatedAppointment
          : appointment
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Appointments
          </h1>

          <p className="mt-2 text-slate-500">
            Manage bookings, consultations and patient schedules.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <CalendarPlus size={20} />
          Book Appointment
        </button>
      </div>

      {/* Statistics */}

      <AppointmentStats appointments={appointments} />

      {/* Search */}

      <AppointmentSearch />

      {/* Table */}

      <AppointmentTable
        appointments={appointments}
        onDelete={handleDeleteAppointment}
        onUpdate={handleUpdateAppointment}
      />

      {/* Booking Modal */}

      <BookAppointmentModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddAppointment}
        appointments={appointments}
      />
    </div>
  );
};

export default Appointments;