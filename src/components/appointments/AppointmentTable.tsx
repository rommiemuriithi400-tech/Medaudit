import { Eye, Pencil, Trash2 } from "lucide-react";
import { appointments } from "../../data/appointments";

const AppointmentTable = () => {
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
          {appointments.map((appointment) => (
            <tr
              key={appointment.id}
              className="border-t hover:bg-slate-50"
            >
              <td className="px-6 py-5">{appointment.id}</td>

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
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    appointment.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : appointment.status === "Waiting"
                      ? "bg-yellow-100 text-yellow-700"
                      : appointment.status === "Completed"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {appointment.status}
                </span>
              </td>

              <td className="px-6 py-5">
                <div className="flex justify-center gap-2">
                  <button className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700">
                    <Eye size={18} />
                  </button>

                  <button className="rounded-lg bg-emerald-600 p-2 text-white hover:bg-emerald-700">
                    <Pencil size={18} />
                  </button>

                  <button className="rounded-lg bg-red-600 p-2 text-white hover:bg-red-700">
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;