import {
  Calendar,
  Clock3,
  UserCheck,
  Stethoscope,
} from "lucide-react";

import type { Appointment } from "../../types/appointment";
import { doctors } from "../../data/doctors";

type Props = {
  appointments: Appointment[];
};

const AppointmentStats = ({ appointments }: Props) => {
  const today = new Date().toISOString().split("T")[0];

  const todaysAppointments = appointments.filter(
    (appointment) => appointment.date === today
  ).length;

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  const waitingAppointments = appointments.filter(
    (appointment) => appointment.status === "Waiting"
  ).length;

  const doctorsOnDuty = doctors.length;

  const stats = [
    {
      title: "Today's Appointments",
      value: todaysAppointments,
      icon: Calendar,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Completed",
      value: completedAppointments,
      icon: UserCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Waiting",
      value: waitingAppointments,
      icon: Clock3,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Doctors On Duty",
      value: doctorsOnDuty,
      icon: Stethoscope,
      color: "bg-purple-100 text-purple-600",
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

              <div className={`rounded-2xl p-4 ${stat.color}`}>
                <Icon size={30} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AppointmentStats;