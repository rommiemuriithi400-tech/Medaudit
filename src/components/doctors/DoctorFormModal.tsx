import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import toast from "react-hot-toast";

import type { Doctor } from "../../types/doctor";

type Props = {
  open: boolean;
  doctor: Doctor | null;
  onClose: () => void;
  onSave: (doctor: Doctor) => void;
};

const emptyForm: Doctor = {
  id: "",
  firstName: "",
  lastName: "",
  specialty: "",
  department: "",
  email: "",
  phone: "",
  status: "Available",
  licenseNumber: "",
  experience: 0,
  room: "",
  bio: "",
};

const DoctorFormModal = ({
  open,
  doctor,
  onClose,
  onSave,
}: Props) => {
  const [form, setForm] = useState<Doctor>(emptyForm);

  /* Load doctor when editing */

  useEffect(() => {
    if (doctor) {
      setForm(doctor);
    } else {
      setForm(emptyForm);
    }
  }, [doctor, open]);

  if (!open) {
    return null;
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "experience"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.specialty.trim() ||
      !form.department.trim() ||
      !form.email.trim() ||
      !form.phone.trim()
    ) {
      toast.error(
        "Please complete all required fields."
      );
      return;
    }

    const doctorToSave: Doctor = {
      ...form,
      id:
        form.id ||
        `DOC-${Date.now()}`,
    };

    onSave(doctorToSave);

    toast.success(
      doctor
        ? "Doctor updated successfully."
        : "Doctor added successfully."
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-5">

          <div>
            <h2 className="text-2xl font-black text-slate-900">
              {doctor
                ? "Edit Doctor"
                : "Add Doctor"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {doctor
                ? "Update doctor information."
                : "Register a new doctor."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={24} />
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-6"
        >

          {/* Name */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                First Name *
              </label>

              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Last Name *
              </label>

              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* Specialty / Department */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Specialty *
              </label>

              <input
                name="specialty"
                value={form.specialty}
                onChange={handleChange}
                placeholder="Cardiology"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Department *
              </label>

              <input
                name="department"
                value={form.department}
                onChange={handleChange}
                placeholder="Cardiology"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* Contact */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email *
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="doctor@hospital.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone *
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+254 700 000 000"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* License / Experience */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                License Number
              </label>

              <input
                name="licenseNumber"
                value={form.licenseNumber || ""}
                onChange={handleChange}
                placeholder="KMPDC-12345"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Experience (Years)
              </label>

              <input
                type="number"
                min="0"
                name="experience"
                value={form.experience ?? 0}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* Room / Status */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Room
              </label>

              <input
                name="room"
                value={form.room || ""}
                onChange={handleChange}
                placeholder="Room 204"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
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

          </div>

          {/* Bio */}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Professional Bio
            </label>

            <textarea
              name="bio"
              value={form.bio || ""}
              onChange={handleChange}
              rows={4}
              placeholder="Brief professional background..."
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Buttons */}

          <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Save size={18} />

              {doctor
                ? "Update Doctor"
                : "Save Doctor"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default DoctorFormModal;