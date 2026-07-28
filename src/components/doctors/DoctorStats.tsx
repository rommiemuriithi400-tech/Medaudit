import {
  Users,
  Stethoscope,
  Building2,
  Activity
} from "lucide-react";

const DoctorStats = () => {
  const stats = [
    {
      title: "Doctors",
      value: "124",
      icon: Users,
    },
    {
      title: "Specialists",
      value: "52",
      icon: Stethoscope,
    },
    {
      title: "Departments",
      value: "18",
      icon: Building2,
    },
    {
      title: "On Duty",
      value: "87",
      icon: Activity,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl bg-white p-6 shadow"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-4xl font-black">
                  {stat.value}
                </h2>
              </div>

              <div className="rounded-2xl bg-blue-100 p-4">
                <Icon className="text-blue-600" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DoctorStats;