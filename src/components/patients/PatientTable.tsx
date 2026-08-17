import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import type { Patient } from "../../types/patient";

type Props = {
  patients: Patient[];
  onView: (patient: Patient) => void;
  onEdit: (patient: Patient) => void;
  onDelete: (id: string) => void;
};

const PatientTable = ({
  patients,
  onView,
  onEdit,
  onDelete,
}: Props) => {
  if (patients.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-12 text-center shadow">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
          <Eye
            size={28}
            className="text-slate-400"
          />
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-900">
          No patients found
        </h3>

        <p className="mt-2 text-slate-500">
          Try changing your search or filter.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow">

      {/* Desktop Table */}

      <div className="hidden overflow-x-auto lg:block">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                ID
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Gender
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Phone
              </th>

              <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">
                Insurance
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

            {patients.map((patient) => (
              <tr
                key={patient.id}
                className="border-t border-slate-100 transition hover:bg-slate-50"
              >

                {/* ID */}

                <td className="px-6 py-5 text-sm font-semibold text-slate-600">
                  {patient.id}
                </td>

                {/* Patient */}

                <td className="px-6 py-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-600">
                      {patient.firstName.charAt(0)}
                      {patient.lastName.charAt(0)}
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {patient.firstName}{" "}
                        {patient.lastName}
                      </p>

                      <p className="text-sm text-slate-500">
                        {patient.email ||
                          "No email"}
                      </p>
                    </div>

                  </div>

                </td>

                {/* Gender */}

                <td className="px-6 py-5 text-sm text-slate-600">
                  {patient.gender}
                </td>

                {/* Phone */}

                <td className="px-6 py-5 text-sm text-slate-600">
                  {patient.phone}
                </td>

                {/* Insurance */}

                <td className="px-6 py-5">

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                    {patient.insurance ||
                      "None"}
                  </span>

                </td>

                {/* Status */}

                <td className="px-6 py-5">

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      patient.status ===
                      "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {patient.status}
                  </span>

                </td>

                {/* Actions */}

                <td className="px-6 py-5">

                  <div className="flex justify-center gap-2">

                    {/* View */}

                    <button
                      type="button"
                      onClick={() =>
                        onView(patient)
                      }
                      className="rounded-lg bg-blue-600 p-2 text-white transition hover:bg-blue-700"
                      title="View patient"
                    >
                      <Eye size={18} />
                    </button>

                    {/* Edit */}

                    <button
                      type="button"
                      onClick={() =>
                        onEdit(patient)
                      }
                      className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                      title="Edit patient"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* Delete */}

                    <button
                      type="button"
                      onClick={() =>
                        onDelete(patient.id)
                      }
                      className="rounded-lg bg-red-600 p-2 text-white transition hover:bg-red-700"
                      title="Delete patient"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Mobile Cards */}

      <div className="divide-y divide-slate-100 lg:hidden">

        {patients.map((patient) => (
          <div
            key={patient.id}
            className="p-5"
          >

            <div className="flex items-start justify-between gap-4">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-600">
                  {patient.firstName.charAt(0)}
                  {patient.lastName.charAt(0)}
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {patient.firstName}{" "}
                    {patient.lastName}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {patient.id}
                  </p>
                </div>

              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  patient.status ===
                  "Active"
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {patient.status}
              </span>

            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">

              <div>
                <p className="text-slate-400">
                  Phone
                </p>

                <p className="font-semibold text-slate-700">
                  {patient.phone}
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Gender
                </p>

                <p className="font-semibold text-slate-700">
                  {patient.gender}
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Insurance
                </p>

                <p className="font-semibold text-slate-700">
                  {patient.insurance ||
                    "None"}
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  County
                </p>

                <p className="font-semibold text-slate-700">
                  {patient.county ||
                    "Not provided"}
                </p>
              </div>

            </div>

            {/* Mobile Actions */}

            <div className="mt-5 flex gap-2">

              <button
                type="button"
                onClick={() =>
                  onView(patient)
                }
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Eye size={17} />
                View
              </button>

              <button
                type="button"
                onClick={() =>
                  onEdit(patient)
                }
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <Pencil size={17} />
                Edit
              </button>

              <button
                type="button"
                onClick={() =>
                  onDelete(patient.id)
                }
                className="rounded-xl bg-red-600 px-4 py-3 text-white hover:bg-red-700"
                title="Delete patient"
              >
                <Trash2 size={17} />
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default PatientTable;