import { Eye } from "lucide-react";
import { patients } from "../../data/patients";
const PatientTable = () => {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow">
      <table className="min-w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-4 text-left">Patient ID</th>
            <th className="px-6 py-4 text-left">Name</th>
            <th className="px-6 py-4 text-left">Gender</th>
            <th className="px-6 py-4 text-left">Insurance</th>
            <th className="px-6 py-4 text-left">Status</th>
            <th className="px-6 py-4 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr
              key={patient.id}
              className="border-t hover:bg-slate-50"
            >
              <td className="px-6 py-5">{patient.id}</td>

              <td className="px-6 py-5">
                {patient.firstName} {patient.lastName}
              </td>

              <td className="px-6 py-5">{patient.gender}</td>

              <td className="px-6 py-5">{patient.insurance}</td>

              <td className="px-6 py-5">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    patient.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {patient.status}
                </span>
              </td>

              <td className="px-6 py-5 text-center">
                <button className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700">
                  <Eye size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;