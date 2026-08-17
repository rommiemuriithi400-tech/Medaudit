import {
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
} from "lucide-react";

import type { Doctor } from "../../types/doctor";

type Props = {
  doctors: Doctor[];
  onView: (doctor: Doctor) => void;
  onEdit: (doctor: Doctor) => void;
  onDelete: (id: string) => void;
};

const DoctorTable = ({
  doctors,
  onView,
  onEdit,
  onDelete,
}: Props) => {
  if (doctors.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-12 text-center shadow">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
          <Eye
            size={28}
            className="text-slate-400"
          />
        </div>

        <h3 className="mt-5 text-xl font-black text-slate-900">
          No Doctors Found
        </h3>

        <p className="mt-2 text-slate-500">
          No doctors match your current search or filter.
        </p>

      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow">

      {/* Desktop Table */}

      <div className="hidden overflow-x-auto md:block">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Specialty
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Department
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Contact
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-bold text-slate-600">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {doctors.map((doctor) => {

              const initials =
                `${doctor.firstName.charAt(0)}${doctor.lastName.charAt(0)}`;

              return (
                <tr
                  key={doctor.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50"
                >

                  {/* Doctor */}

                  <td className="px-6 py-5">

                    <div className="flex items-center gap-4">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-600">
                        {initials}
                      </div>

                      <div>

                        <p className="font-bold text-slate-900">
                          Dr. {doctor.firstName}{" "}
                          {doctor.lastName}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {doctor.id}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Specialty */}

                  <td className="px-6 py-5">

                    <p className="font-medium text-slate-700">
                      {doctor.specialty}
                    </p>

                  </td>

                  {/* Department */}

                  <td className="px-6 py-5">

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                      {doctor.department}
                    </span>

                  </td>

                  {/* Contact */}

                  <td className="px-6 py-5">

                    <div className="space-y-2">

                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail size={15} />
                        <span className="max-w-[180px] truncate">
                          {doctor.email}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Phone size={15} />
                        {doctor.phone}
                      </div>

                    </div>

                  </td>

                  {/* Status */}

                  <td className="px-6 py-5">

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        doctor.status === "On Duty"
                          ? "bg-blue-100 text-blue-700"
                          : doctor.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : doctor.status === "On Leave"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {doctor.status}
                    </span>

                  </td>

                  {/* Actions */}

                  <td className="px-6 py-5">

                    <div className="flex justify-center gap-2">

                      {/* View */}

                      <button
                        type="button"
                        title="View Doctor"
                        onClick={() => onView(doctor)}
                        className="rounded-lg bg-blue-600 p-2 text-white transition hover:bg-blue-700"
                      >
                        <Eye size={18} />
                      </button>

                      {/* Edit */}

                      <button
                        type="button"
                        title="Edit Doctor"
                        onClick={() => onEdit(doctor)}
                        className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* Delete */}

                      <button
                        type="button"
                        title="Delete Doctor"
                        onClick={() => onDelete(doctor.id)}
                        className="rounded-lg bg-red-600 p-2 text-white transition hover:bg-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

      {/* Mobile Cards */}

      <div className="space-y-4 p-4 md:hidden">

        {doctors.map((doctor) => {

          const initials =
            `${doctor.firstName.charAt(0)}${doctor.lastName.charAt(0)}`;

          return (
            <div
              key={doctor.id}
              className="rounded-2xl border border-slate-200 p-5"
            >

              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-600">
                    {initials}
                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Dr. {doctor.firstName}{" "}
                      {doctor.lastName}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {doctor.specialty}
                    </p>

                  </div>

                </div>

                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    doctor.status === "On Duty"
                      ? "bg-blue-100 text-blue-700"
                      : doctor.status === "Available"
                      ? "bg-green-100 text-green-700"
                      : doctor.status === "On Leave"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {doctor.status}
                </span>

              </div>

              <div className="mt-5 space-y-2 text-sm text-slate-500">

                <p>
                  <span className="font-semibold text-slate-700">
                    ID:
                  </span>{" "}
                  {doctor.id}
                </p>

                <p>
                  <span className="font-semibold text-slate-700">
                    Department:
                  </span>{" "}
                  {doctor.department}
                </p>

                <p className="flex items-center gap-2">
                  <Mail size={15} />
                  {doctor.email}
                </p>

                <p className="flex items-center gap-2">
                  <Phone size={15} />
                  {doctor.phone}
                </p>

              </div>

              <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">

                <button
                  type="button"
                  onClick={() => onView(doctor)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Eye size={16} />
                  View
                </button>

                <button
                  type="button"
                  onClick={() => onEdit(doctor)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(doctor.id)}
                  className="rounded-lg bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                >
                  <Trash2 size={16} />
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default DoctorTable;