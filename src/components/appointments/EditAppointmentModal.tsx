import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import type { Appointment } from "../../types/appointment";

type Props = {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onSave: (appointment: Appointment) => void;
};

const EditAppointmentModal = ({
  open,
  appointment,
  onClose,
  onSave,
}: Props) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] =
    useState<Appointment["status"]>("Confirmed");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!appointment) return;

    setDate(appointment.date);
    setTime(appointment.time);
    setStatus(appointment.status);
    setNotes(appointment.notes || "");
  }, [appointment]);

  if (!open || !appointment) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time || !status) {
      toast.error("Please complete all required fields.");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    if (date < today) {
      toast.error("Appointment date cannot be in the past.");
      return;
    }

    const updatedAppointment: Appointment = {
      ...appointment,
      date,
      time,
      status,
      notes,
    };

    onSave(updatedAppointment);

    toast.success("Appointment updated successfully.");

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-slate-900">
              Edit Appointment
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {appointment.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-slate-100"
          >
            <X size={26} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 md:grid-cols-2"
        >

          {/* Patient */}
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Patient
            </label>

            <input
              value={appointment.patient}
              readOnly
              className="w-full rounded-xl border bg-slate-100 p-3 text-slate-600"
            />
          </div>

          {/* Doctor */}
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Doctor
            </label>

            <input
              value={appointment.doctor}
              readOnly
              className="w-full rounded-xl border bg-slate-100 p-3 text-slate-600"
            />
          </div>

          {/* Department */}
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Department
            </label>

            <input
              value={appointment.department}
              readOnly
              className="w-full rounded-xl border bg-slate-100 p-3 text-slate-600"
            />
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Appointment Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Time */}
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Time
            </label>

            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select Time</option>
              <option value="09:00 AM">09:00 AM</option>
              <option value="09:30 AM">09:30 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="10:30 AM">10:30 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="11:30 AM">11:30 AM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="02:30 PM">02:30 PM</option>
              <option value="03:00 PM">03:00 PM</option>
              <option value="03:30 PM">03:30 PM</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value as Appointment["status"]
                )
              }
              className="w-full rounded-xl border border-slate-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Waiting">Waiting</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="No Show">No Show</option>
            </select>
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label className="mb-2 block font-semibold text-slate-700">
              Notes
            </label>

            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Appointment notes..."
              className="w-full rounded-xl border border-slate-200 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Buttons */}
          <div className="mt-2 flex justify-end gap-4 md:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-6 py-3 font-semibold transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditAppointmentModal;