import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import type { Appointment } from "../../types/appointment";

import EditAppointmentModal from "./EditAppointmentModal";
import AppointmentDetailsModal from "./AppointmentDetailsModal";

type Props = {
  appointments: Appointment[];
  onDelete: (id: string) => void;
  onUpdate: (appointment: Appointment) => void;
};

const AppointmentTable = ({
  appointments,
  onDelete,
  onUpdate,
}: Props) => {
  const [editingAppointment, setEditingAppointment] =
    useState<Appointment | null>(null);

  const [viewingAppointment, setViewingAppointment] =
    useState<Appointment | null>(null);

  // --------------------------------------------------
  // VIEW APPOINTMENT
  // --------------------------------------------------

  const handleView = (appointment: Appointment) => {
    setViewingAppointment(appointment);
  };

  // --------------------------------------------------
  // EDIT APPOINTMENT
  // --------------------------------------------------

  const handleEdit = (appointment: Appointment) => {
    setEditingAppointment(appointment);
  };

  // --------------------------------------------------
  // DELETE APPOINTMENT
  // --------------------------------------------------

  const handleDelete = (appointment: Appointment) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete appointment ${appointment.id}?\n\nPatient: ${appointment.patient}`
    );

    if (!confirmed) {
      return;
    }

    onDelete(appointment.id);

    toast.success("Appointment deleted successfully.");
  };

  // --------------------------------------------------
  // STATUS COLORS
  // --------------------------------------------------

  const getStatusStyle = (
    status: Appointment["status"]
  ) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";

      case "Waiting":
        return "bg-yellow-100 text-yellow-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      case "Pending":
        return "bg-orange-100 text-orange-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      case "No Show":
        return "bg-slate-200 text-slate-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <>
      {/* =====================================================
          APPOINTMENT TABLE
      ====================================================== */}

      <div className="overflow-x-auto rounded-3xl bg-white shadow">

        <table className="min-w-full">

          {/* -------------------------------------------------
              TABLE HEADER
          -------------------------------------------------- */}

          <thead className="bg-slate-100">
            <tr>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                ID
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                Department
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                Date
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                Time
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-bold text-slate-700">
                Actions
              </th>

            </tr>
          </thead>

          {/* -------------------------------------------------
              TABLE BODY
          -------------------------------------------------- */}

          <tbody>

            {appointments.length === 0 ? (

              <tr>

                <td
                  colSpan={8}
                  className="px-6 py-16 text-center"
                >

                  <div className="flex flex-col items-center">

                    <div className="mb-4 rounded-full bg-slate-100 p-4">
                      <Eye
                        size={28}
                        className="text-slate-400"
                      />
                    </div>

                    <p className="text-lg font-bold text-slate-700">
                      No appointments found
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filter.
                    </p>

                  </div>

                </td>

              </tr>

            ) : (

              appointments.map((appointment) => (

                <tr
                  key={appointment.id}
                  className="border-t transition hover:bg-slate-50"
                >

                  {/* ID */}

                  <td className="px-6 py-5">
                    <span className="font-semibold text-slate-700">
                      {appointment.id}
                    </span>
                  </td>

                  {/* PATIENT */}

                  <td className="px-6 py-5">
                    <span className="font-semibold text-slate-900">
                      {appointment.patient}
                    </span>
                  </td>

                  {/* DOCTOR */}

                  <td className="px-6 py-5">
                    <span className="text-slate-700">
                      {appointment.doctor}
                    </span>
                  </td>

                  {/* DEPARTMENT */}

                  <td className="px-6 py-5">
                    <span className="text-slate-700">
                      {appointment.department}
                    </span>
                  </td>

                  {/* DATE */}

                  <td className="px-6 py-5">
                    <span className="text-slate-700">
                      {appointment.date}
                    </span>
                  </td>

                  {/* TIME */}

                  <td className="px-6 py-5">
                    <span className="text-slate-700">
                      {appointment.time}
                    </span>
                  </td>

                  {/* STATUS */}

                  <td className="px-6 py-5">

                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>

                  </td>

                  {/* ACTIONS */}

                  <td className="px-6 py-5">

                    <div className="flex justify-center gap-2">

                      {/* VIEW */}

                      <button
                        type="button"
                        title="View appointment"
                        onClick={() =>
                          handleView(appointment)
                        }
                        className="rounded-lg bg-blue-600 p-2 text-white transition hover:bg-blue-700"
                      >
                        <Eye size={18} />
                      </button>

                      {/* EDIT */}

                      <button
                        type="button"
                        title="Edit appointment"
                        onClick={() =>
                          handleEdit(appointment)
                        }
                        className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* DELETE */}

                      <button
                        type="button"
                        title="Delete appointment"
                        onClick={() =>
                          handleDelete(appointment)
                        }
                        className="rounded-lg bg-red-600 p-2 text-white transition hover:bg-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {/* =====================================================
          EDIT APPOINTMENT MODAL
      ====================================================== */}

      <EditAppointmentModal
        open={editingAppointment !== null}
        appointment={editingAppointment}
        onClose={() => {
          setEditingAppointment(null);
        }}
        onSave={(updatedAppointment) => {

          onUpdate(updatedAppointment);

          setEditingAppointment(null);

        }}
      />

      {/* =====================================================
          APPOINTMENT DETAILS MODAL
      ====================================================== */}

      <AppointmentDetailsModal
        open={viewingAppointment !== null}
        appointment={viewingAppointment}
        onClose={() => {
          setViewingAppointment(null);
        }}
        onEdit={(appointment) => {

          setViewingAppointment(null);

          setEditingAppointment(appointment);

        }}
      />

    </>
  );
};

export default AppointmentTable;