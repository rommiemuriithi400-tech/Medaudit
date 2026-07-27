import { Users, UserCheck, UserPlus, HeartPulse } from "lucide-react";

const stats = [
  {
    title: "Total Patients",
    value: "15,284",
    icon: Users,
  },
  {
    title: "Today's Admissions",
    value: "84",
    icon: UserPlus,
  },
  {
    title: "Discharged",
    value: "47",
    icon: UserCheck,
  },
  {
    title: "Critical Cases",
    value: "9",
    icon: HeartPulse,
  },
];

const PatientStats = () => {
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
                  className="text-blue-600"
                  size={30}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PatientStats;