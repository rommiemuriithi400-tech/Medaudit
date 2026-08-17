import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
} from "lucide-react";

import type { Patient } from "../../types/patient";

type Props = {
  patients: Patient[];
};

const PatientStats = ({ patients }: Props) => {
  const totalPatients = patients.length;

  const activePatients = patients.filter(
    (patient) => patient.status === "Active"
  ).length;

  const dischargedPatients = patients.filter(
    (patient) => patient.status === "Discharged"
  ).length;

  const shaPatients = patients.filter(
    (patient) => patient.insurance === "SHA"
  ).length;

  const stats = [
    {
      title: "Total Patients",
      value: totalPatients,
      icon: Users,
      style: "bg-blue-100 text-blue-600",
    },
    {
      title: "Active Patients",
      value: activePatients,
      icon: UserCheck,
      style: "bg-green-100 text-green-600",
    },
    {
      title: "Discharged",
      value: dischargedPatients,
      icon: UserX,
      style: "bg-orange-100 text-orange-600",
    },
    {
      title: "SHA Patients",
      value: shaPatients,
      icon: ShieldCheck,
      style: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl bg-white p-6 shadow transition hover:shadow-lg"
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-4xl font-black text-slate-900">
                  {stat.value}
                </h2>
              </div>

              <div
                className={`rounded-2xl p-4 ${stat.style}`}
              >
                <Icon size={28} />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PatientStats;