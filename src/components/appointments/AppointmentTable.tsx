import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Appointment } from "../../types/appointment";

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
  const getStatusStyle = (status: Appointment["status"]) => {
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
        return "bg-gray-200 text-gray-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow">
      <table className="min-w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-4 text-left">ID</th>
            <th className="px-6 py-4 text-left">Patient</th>
            <th className="px-6 py-4 text-left">Doctor</th>
            <th className="px-6 py-4 text-left">Department</th>
            <th className="px-6 py-4 text-left">Date</th>
            <th className="px-6 py-4 text-left">Time</th>
            <th className="px-6 py-4 text-left">Status</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="py-8 text-center text-slate-500"
              >
                No appointments found.
              </td>
            </tr>
          ) : (
            appointments.map((appointment) => (
              <tr
                key={appointment.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-6 py-5 font-medium">
                  {appointment.id}
                </td>

                <td className="px-6 py-5">
                  {appointment.patient}
                </td>

                <td className="px-6 py-5">
                  {appointment.doctor}
                </td>

                <td className="px-6 py-5">
                  {appointment.department}
                </td>

                <td className="px-6 py-5">
                  {appointment.date}
                </td>

                <td className="px-6 py-5">
                  {appointment.time}
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-center gap-2">

                    <button
                      title="View"
                      className="rounded-lg bg-blue-600 p-2 text-white transition hover:bg-blue-700"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      title="Edit"
                      onClick={() => onUpdate(appointment)}
                      className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      title="Delete"
                      onClick={() => onDelete(appointment.id)}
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
  );
};

export default AppointmentTable;