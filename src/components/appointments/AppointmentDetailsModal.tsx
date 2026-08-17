import {
  X,
  Calendar,
  Clock3,
  User,
  Stethoscope,
  FileText,
} from "lucide-react";

import type { Appointment } from "../../types/appointment";

type Props = {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onEdit: (appointment: Appointment) => void;
};

const AppointmentDetailsModal = ({
  open,
  appointment,
  onClose,
  onEdit,
}: Props) => {
  if (!open || !appointment) {
    return null;
  }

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      {/* Modal */}
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-5">

          <div>
            <h2 className="text-2xl font-black text-slate-900">
              Appointment Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {appointment.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-slate-100"
            aria-label="Close"
          >
            <X size={24} />
          </button>

        </div>

        {/* ==================================================
            SCROLLABLE CONTENT
        ================================================== */}

        <div className="flex-1 overflow-y-auto p-6">

          <div className="space-y-5">

            {/* STATUS */}

            <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-5">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Appointment Status
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                    appointment.status
                  )}`}
                >
                  {appointment.status}
                </span>
              </div>

              <div className="hidden rounded-2xl bg-blue-100 p-3 sm:block">
                <Calendar
                  size={28}
                  className="text-blue-600"
                />
              </div>

            </div>

            {/* PATIENT / DOCTOR */}

            <div className="grid gap-4 sm:grid-cols-2">

              {/* Patient */}

              <div className="rounded-2xl border border-slate-200 p-5">

                <div className="mb-3 flex items-center gap-3">

                  <div className="rounded-xl bg-blue-100 p-2">
                    <User
                      size={20}
                      className="text-blue-600"
                    />
                  </div>

                  <span className="text-sm font-semibold text-slate-500">
                    Patient
                  </span>

                </div>

                <p className="text-lg font-bold text-slate-900">
                  {appointment.patient}
                </p>

              </div>

              {/* Doctor */}

              <div className="rounded-2xl border border-slate-200 p-5">

                <div className="mb-3 flex items-center gap-3">

                  <div className="rounded-xl bg-purple-100 p-2">
                    <Stethoscope
                      size={20}
                      className="text-purple-600"
                    />
                  </div>

                  <span className="text-sm font-semibold text-slate-500">
                    Doctor
                  </span>

                </div>

                <p className="text-lg font-bold text-slate-900">
                  {appointment.doctor}
                </p>

              </div>

            </div>

            {/* APPOINTMENT INFORMATION */}

            <div className="grid gap-4 sm:grid-cols-3">

              {/* Department */}

              <div className="rounded-2xl bg-slate-50 p-4">

                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Department
                </p>

                <p className="mt-2 font-bold text-slate-900">
                  {appointment.department}
                </p>

              </div>

              {/* Date */}

              <div className="rounded-2xl bg-slate-50 p-4">

                <div className="flex items-center gap-2">

                  <Calendar
                    size={16}
                    className="text-blue-600"
                  />

                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Date
                  </p>

                </div>

                <p className="mt-2 font-bold text-slate-900">
                  {appointment.date}
                </p>

              </div>

              {/* Time */}

              <div className="rounded-2xl bg-slate-50 p-4">

                <div className="flex items-center gap-2">

                  <Clock3
                    size={16}
                    className="text-blue-600"
                  />

                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Time
                  </p>

                </div>

                <p className="mt-2 font-bold text-slate-900">
                  {appointment.time}
                </p>

              </div>

            </div>

            {/* NOTES */}

            <div>

              <div className="mb-2 flex items-center gap-2">

                <FileText
                  size={18}
                  className="text-slate-500"
                />

                <p className="font-semibold text-slate-700">
                  Notes
                </p>

              </div>

              <div className="min-h-[100px] rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                {appointment.notes || "No notes added for this appointment."}
              </div>

            </div>

          </div>

        </div>

        {/* ==================================================
            FOOTER
        ================================================== */}

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-slate-200 bg-white p-5 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(appointment);
            }}
            className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            Edit Appointment
          </button>

        </div>

      </div>

    </div>
  );
};

export default AppointmentDetailsModal;