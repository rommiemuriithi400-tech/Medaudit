import {
  Calendar,
  Clock3,
  Stethoscope,
  UserCheck,
} from "lucide-react";

import type { Appointment } from "../../types/appointment";

type Props = {
  appointments: Appointment[];
};

const AppointmentStats = ({ appointments }: Props) => {
  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

  // Today's appointments
  const todayAppointments = appointments.filter(
    (appointment) => appointment.date === today
  ).length;

  // Completed appointments
  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  // Waiting appointments
  const waitingAppointments = appointments.filter(
    (appointment) => appointment.status === "Waiting"
  ).length;

  // Doctors who have appointments
  const doctorsOnDuty = new Set(
    appointments
      .filter(
        (appointment) =>
          appointment.date === today &&
          appointment.status !== "Cancelled" &&
          appointment.status !== "No Show"
      )
      .map((appointment) => appointment.doctor)
  ).size;

  const stats = [
    {
      title: "Today's Appointments",
      value: todayAppointments,
      icon: Calendar,
    },
    {
      title: "Completed",
      value: completedAppointments,
      icon: UserCheck,
    },
    {
      title: "Waiting",
      value: waitingAppointments,
      icon: Clock3,
    },
    {
      title: "Doctors On Duty",
      value: doctorsOnDuty,
      icon: Stethoscope,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-4xl font-black text-slate-900">
                  {stat.value}
                </h2>
              </div>

              <div className="rounded-2xl bg-blue-100 p-4">
                <Icon
                  size={30}
                  className="text-blue-600"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AppointmentStats;