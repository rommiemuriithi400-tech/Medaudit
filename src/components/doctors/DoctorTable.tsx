import { Eye, Pencil, Trash2 } from "lucide-react";
import { doctors } from "../../data/doctors";
import { Link } from "react-router-dom";
const DoctorTable = () => {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow">
      <table className="min-w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-4 text-left">Doctor ID</th>
            <th className="px-6 py-4 text-left">Name</th>
            <th className="px-6 py-4 text-left">Department</th>
            <th className="px-6 py-4 text-left">Specialty</th>
            <th className="px-6 py-4 text-left">Patients</th>
            <th className="px-6 py-4 text-left">Experience</th>
            <th className="px-6 py-4 text-left">Status</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doctor) => (
            <tr
              key={doctor.id}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="px-6 py-5 font-medium">
                {doctor.id}
              </td>

              <td className="px-6 py-5">
                <div>
                  <p className="font-semibold">
                    Dr. {doctor.firstName} {doctor.lastName}
                  </p>

                  <p className="text-sm text-slate-500">
                    {doctor.email}
                  </p>
                </div>
              </td>

              <td className="px-6 py-5">
                {doctor.department}
              </td>

              <td className="px-6 py-5">
                {doctor.specialty}
              </td>

              <td className="px-6 py-5">
                {doctor.patients}
              </td>

              <td className="px-6 py-5">
                {doctor.experience} yrs
              </td>

              <td className="px-6 py-5">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    doctor.status === "Available"
                      ? "bg-green-100 text-green-700"
                      : doctor.status === "Busy"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {doctor.status}
                </span>
              </td>

              <td className="px-6 py-5">
                <div className="flex justify-center gap-2">
                <Link to={`/doctors/${doctor.id}`}>    
                  <button className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700">
                    <Eye size={18} />
                  </button>
                </Link>
                <Link to={`/doctors/${doctor.id}`}>
                  <button className="rounded-lg bg-emerald-600 p-2 text-white hover:bg-emerald-700">
                    <Pencil size={18} />
                  </button>
                </Link>
                <Link to={`/doctors/${doctor.id}`}>
                  <button className="rounded-lg bg-red-600 p-2 text-white hover:bg-red-700">
                    <Trash2 size={18} />
                  </button>
                </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorTable;