import { useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import type { Appointment } from "../../types/appointment";
import { patients } from "../../data/patients";
import { doctors } from "../../data/doctors";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (appointment: Appointment) => void;
  appointments: Appointment[];
};

const BookAppointmentModal = ({
  open,
  onClose,
  onSave,
  appointments,
}: Props) => {
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] =
    useState<Appointment["status"]>("Confirmed");
  const [notes, setNotes] = useState("");

  if (!open) return null;

  const resetForm = () => {
    setPatientId("");
    setDoctorId("");
    setDate("");
    setTime("");
    setStatus("Confirmed");
    setNotes("");
  };

  const selectedDoctor = doctors.find(
    (doctor) => doctor.id === doctorId
  );

  const selectedPatient = patients.find(
    (patient) => patient.id === patientId
  );

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!patientId || !doctorId || !date || !time) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    if (date < today) {
      toast.error("Appointment date cannot be in the past.");
      return;
    }

    if (!selectedDoctor || !selectedPatient) {
      toast.error("Invalid doctor or patient selected.");
      return;
    }

    const doctorName = `Dr. ${selectedDoctor.firstName} ${selectedDoctor.lastName}`;

    const conflict = appointments.some(
      (appointment) =>
        appointment.doctor === doctorName &&
        appointment.date === date &&
        appointment.time === time
    );

    if (conflict) {
      toast.error(
        "This doctor already has an appointment at the selected time."
      );
      return;
    }

    const newAppointment: Appointment = {
      id: `APT-${Date.now()}`,
      patient: `${selectedPatient.firstName} ${selectedPatient.lastName}`,
      doctor: doctorName,
      department: selectedDoctor.department,
      date,
      time,
      status,
      notes,
    };

    onSave(newAppointment);

    toast.success("Appointment booked successfully.");

    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <h2 className="text-2xl font-bold">
            Book Appointment
          </h2>

          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={22} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 p-6 md:grid-cols-2"
        >

          {/* Patient */}

          <div>
            <label className="mb-2 block font-semibold">
              Patient
            </label>

            <select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="w-full rounded-xl border p-3"
            >
              <option value="">Select Patient</option>

              {patients.map((patient) => (
                <option
                  key={patient.id}
                  value={patient.id}
                >
                  {patient.firstName} {patient.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Doctor */}

          <div>
            <label className="mb-2 block font-semibold">
              Doctor
            </label>

            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full rounded-xl border p-3"
            >
              <option value="">Select Doctor</option>

              {doctors.map((doctor) => (
                <option
                  key={doctor.id}
                  value={doctor.id}
                >
                  Dr. {doctor.firstName} {doctor.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Department */}

          <div>
            <label className="mb-2 block font-semibold">
              Department
            </label>

            <input
              readOnly
              value={selectedDoctor?.department ?? ""}
              className="w-full rounded-xl border bg-slate-100 p-3"
            />
          </div>

          {/* Date */}

          <div>
            <label className="mb-2 block font-semibold">
              Appointment Date
            </label>

            <input
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border p-3"
            />
          </div>

          {/* Time */}

          <div>
            <label className="mb-2 block font-semibold">
              Time
            </label>

            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border p-3"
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
            <label className="mb-2 block font-semibold">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value as Appointment["status"]
                )
              }
              className="w-full rounded-xl border p-3"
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
            <label className="mb-2 block font-semibold">
              Notes
            </label>

            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="Enter appointment notes..."
            />
          </div>

          {/* Buttons */}

          <div className="md:col-span-2 flex justify-end gap-4">

            <button
              type="button"
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="rounded-xl border px-6 py-3 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Save Appointment
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default BookAppointmentModal;