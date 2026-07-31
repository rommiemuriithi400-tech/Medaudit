import { UserPlus } from "lucide-react";

import DoctorStats from "../../components/doctors/DoctorStats";
import DoctorSearch from "../../components/doctors/DoctorSearch";
import DoctorTable from "../../components/doctors/DoctorTable";

const Doctors = () => {
  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Doctors
          </h1>

          <p className="mt-2 text-slate-500">
            Manage doctors, specialties, departments and schedules.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          <UserPlus size={20} />
          Add Doctor
        </button>
      </div>

      <DoctorStats />

      <DoctorSearch />

      <DoctorTable />

    </div>
  );
};

export default Doctors;