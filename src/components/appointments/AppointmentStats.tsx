import {
  Calendar,
  Clock3,
  UserCheck,
  Stethoscope,
} from "lucide-react";

const stats = [
  {
    title: "Today's Appointments",
    value: 48,
    icon: Calendar,
  },
  {
    title: "Completed",
    value: 36,
    icon: UserCheck,
  },
  {
    title: "Waiting",
    value: 9,
    icon: Clock3,
  },
  {
    title: "Doctors On Duty",
    value: 18,
    icon: Stethoscope,
  },
];

const AppointmentStats = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl bg-white p-6 shadow"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-4xl font-black">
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