import PatientStats from "./PatientStats";
import PatientSearch from "./PatientSearch";
import PatientTable from "../../components/patients/PatientTable";
const Patients = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Patients
          </h1>

          <p className="mt-2 text-slate-500">
            Manage patient records and medical history.
          </p>
        </div>

        <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          + Add Patient
        </button>
      </div>

      <PatientStats />

      <PatientSearch />

      <PatientTable />
    </div>
  );
};

export default Patients;