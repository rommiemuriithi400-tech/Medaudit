import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import type { Patient } from "../../types/patient";
import { patients as initialPatients } from "../../data/patients";

import PatientSearch from "../../components/patients/PatientSearch";
import PatientTable from "../../components/patients/PatientTable";
import PatientFormModal from "../../components/patients/PatientFormModal";
import PatientProfile from "../../components/patients/PatientProfile";

const Patients = () => {
  const [patients, setPatients] =
    useState<Patient[]>(initialPatients);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [selectedPatient, setSelectedPatient] =
    useState<Patient | null>(null);

  const filteredPatients = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return patients.filter((patient) => {
      const matchesSearch =
        patient.id.toLowerCase().includes(search) ||
        patient.firstName.toLowerCase().includes(search) ||
        patient.lastName.toLowerCase().includes(search) ||
        patient.phone.toLowerCase().includes(search) ||
        patient.nationalId.toLowerCase().includes(search) ||
        patient.insurance.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        patient.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [patients, searchTerm, statusFilter]);

  /* =========================
     ADD PATIENT
  ========================= */

  const handleAddPatient = (patient: Patient) => {
    setPatients((previous) => [
      ...previous,
      patient,
    ]);
  };

  /* =========================
     UPDATE PATIENT
  ========================= */

  const handleUpdatePatient = (
    updatedPatient: Patient,
  ) => {
    setPatients((previous) =>
      previous.map((patient) =>
        patient.id === updatedPatient.id
          ? updatedPatient
          : patient,
      ),
    );
  };

  /* =========================
     DELETE PATIENT
  ========================= */

  const handleDeletePatient = (id: string) => {
    const patient = patients.find(
      (item) => item.id === id,
    );

    if (!patient) {
      return;
    }

    const confirmed = window.confirm(
      `Delete ${patient.firstName} ${patient.lastName}?`,
    );

    if (!confirmed) {
      return;
    }

    setPatients((previous) =>
      previous.filter(
        (item) => item.id !== id,
      ),
    );

    toast.success(
      "Patient deleted successfully.",
    );
  };

  /* =========================
     VIEW PATIENT
  ========================= */

  const handleViewPatient = (
    patient: Patient,
  ) => {
    setSelectedPatient(patient);
    setIsProfileOpen(true);
  };

  /* =========================
     EDIT PATIENT
  ========================= */

  const handleEditPatient = (
    patient: Patient,
  ) => {
    setSelectedPatient(patient);
    setIsFormOpen(true);
  };

  /* =========================
     CLOSE FORM
  ========================= */

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedPatient(null);
  };

  /* =========================
     CLOSE PROFILE
  ========================= */

  const handleCloseProfile = () => {
    setIsProfileOpen(false);
    setSelectedPatient(null);
  };

  return (
    <div className="space-y-8">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-4xl font-black text-slate-900">
            Patients
          </h1>

          <p className="mt-2 text-slate-500">
            Manage patient records, demographics
            and healthcare information.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedPatient(null);
            setIsFormOpen(true);
          }}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          + Add Patient
        </button>

      </div>

      {/* =========================
          SEARCH
      ========================= */}

      <PatientSearch
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        onSearchChange={setSearchTerm}
        onStatusChange={setStatusFilter}
      />

      {/* =========================
          RESULTS
      ========================= */}

      <div className="flex items-center justify-between">

        <p className="text-sm text-slate-500">
          Showing{" "}
          <span className="font-bold text-slate-800">
            {filteredPatients.length}
          </span>{" "}
          of{" "}
          <span className="font-bold text-slate-800">
            {patients.length}
          </span>{" "}
          patients
        </p>

      </div>

      {/* =========================
          TABLE
      ========================= */}

      <PatientTable
        patients={filteredPatients}
        onView={handleViewPatient}
        onEdit={handleEditPatient}
        onDelete={handleDeletePatient}
      />

      {/* =========================
          ADD / EDIT MODAL
      ========================= */}

      <PatientFormModal
        open={isFormOpen}
        patient={selectedPatient}
        onClose={handleCloseForm}
        onSave={
          selectedPatient
            ? handleUpdatePatient
            : handleAddPatient
        }
      />

      {/* =========================
          PROFILE MODAL
      ========================= */}

      <PatientProfile
        patient={selectedPatient}
        open={isProfileOpen}
        onClose={handleCloseProfile}
      />

    </div>
  );
};

export default Patients;