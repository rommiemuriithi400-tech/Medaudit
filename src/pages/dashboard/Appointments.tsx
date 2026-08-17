import { useState } from "react";
import { CalendarPlus } from "lucide-react";

import type { Appointment } from "../../types/appointment";

import { appointments as initialAppointments } from "../../data/appointments";

import AppointmentStats from "../../components/appointments/AppointmentStats";
import AppointmentSearch from "../../components/appointments/AppointmentSearch";
import AppointmentTable from "../../components/appointments/AppointmentTable";
import BookAppointmentModal from "../../components/appointments/BookAppointmentModal";

const Appointments = () => {
  // ==================================================
  // ALL APPOINTMENTS
  // ==================================================

  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);

  // ==================================================
  // FILTERED APPOINTMENTS
  // ==================================================

  const [filteredAppointments, setFilteredAppointments] =
    useState<Appointment[]>(initialAppointments);

  // ==================================================
  // BOOKING MODAL
  // ==================================================

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  // ==================================================
  // ADD APPOINTMENT
  // ==================================================

  const handleAddAppointment = (
    appointment: Appointment
  ) => {
    setAppointments((prev) => [
      ...prev,
      appointment,
    ]);

    setFilteredAppointments((prev) => [
      ...prev,
      appointment,
    ]);
  };

  // ==================================================
  // DELETE APPOINTMENT
  // ==================================================

  const handleDeleteAppointment = (
    id: string
  ) => {
    setAppointments((prev) =>
      prev.filter(
        (appointment) =>
          appointment.id !== id
      )
    );

    setFilteredAppointments((prev) =>
      prev.filter(
        (appointment) =>
          appointment.id !== id
      )
    );
  };

  // ==================================================
  // UPDATE APPOINTMENT
  // ==================================================

  const handleUpdateAppointment = (
    updatedAppointment: Appointment
  ) => {
    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === updatedAppointment.id
          ? updatedAppointment
          : appointment
      )
    );

    setFilteredAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === updatedAppointment.id
          ? updatedAppointment
          : appointment
      )
    );
  };

  // ==================================================
  // APPLY SEARCH / FILTER
  // ==================================================

  const handleFilter = (
    filtered: Appointment[]
  ) => {
    setFilteredAppointments(filtered);
  };

  return (
    <div className="space-y-8">

      {/* ==================================================
          HEADER
      ================================================== */}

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
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <CalendarPlus size={20} />

          Book Appointment
        </button>

      </div>

      {/* ==================================================
          STATISTICS
      ================================================== */}

      <AppointmentStats
        appointments={appointments}
      />

      {/* ==================================================
          SEARCH / FILTER
      ================================================== */}

      <AppointmentSearch
        appointments={appointments}
        onFilter={handleFilter}
      />

      {/* ==================================================
          TABLE
      ================================================== */}

      <AppointmentTable
        appointments={filteredAppointments}
        onDelete={handleDeleteAppointment}
        onUpdate={handleUpdateAppointment}
      />

      {/* ==================================================
          BOOK APPOINTMENT MODAL
      ================================================== */}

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