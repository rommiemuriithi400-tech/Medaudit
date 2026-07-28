import { UserPlus } from "lucide-react";

const Doctors = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Doctors
          </h1>

          <p className="mt-2 text-slate-500">
            Manage doctors, specialties and availability.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          <UserPlus size={20} />
          Add Doctor
        </button>
      </div>

      <div className="rounded-3xl bg-white p-12 text-center shadow">
        <h2 className="text-2xl font-bold text-slate-800">
          Doctors Module
        </h2>

        <p className="mt-3 text-slate-500">
          This module will manage doctors, departments, schedules,
          consultations and performance analytics.
        </p>
      </div>
    </div>
  );
};

export default Doctors;