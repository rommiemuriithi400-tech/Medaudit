import { useMemo, useState } from "react";
import { Stethoscope, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import type { Doctor } from "../../types/doctor";
import { doctors as initialDoctors } from "../../data/doctors";

import DoctorSearch from "../../components/doctors/DoctorSearch";
import DoctorTable from "../../components/doctors/DoctorTable";
import DoctorFormModal from "../../components/doctors/DoctorFormModal";

const Doctors = () => {
  const navigate = useNavigate();

  /* ================================
     Doctors State
  ================================= */

  const [doctors, setDoctors] =
    useState<Doctor[]>(initialDoctors);

  /* ================================
     Search & Filter State
  ================================= */

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  /* ================================
     Modal State
  ================================= */

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedDoctor, setSelectedDoctor] =
    useState<Doctor | null>(null);

  /* ================================
     Filter Doctors
  ================================= */

  const filteredDoctors = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return doctors.filter((doctor) => {
      const fullName =
        `${doctor.firstName} ${doctor.lastName}`.toLowerCase();

      const matchesSearch =
        doctor.id.toLowerCase().includes(search) ||
        fullName.includes(search) ||
        doctor.specialty.toLowerCase().includes(search) ||
        doctor.department.toLowerCase().includes(search) ||
        doctor.email.toLowerCase().includes(search) ||
        doctor.phone.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        doctor.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [doctors, searchTerm, statusFilter]);

  /* ================================
     Statistics
  ================================= */

  const totalDoctors = doctors.length;

  const onDutyDoctors = doctors.filter(
    (doctor) => doctor.status === "On Duty"
  ).length;

  const availableDoctors = doctors.filter(
    (doctor) => doctor.status === "Available"
  ).length;

  const offDutyDoctors = doctors.filter(
    (doctor) => doctor.status === "Off Duty"
  ).length;

  /* ================================
     Add Doctor
  ================================= */

  const handleAddDoctor = () => {
    setSelectedDoctor(null);
    setIsModalOpen(true);
  };

  /* ================================
     Edit Doctor
  ================================= */

  const handleEditDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  /* ================================
     View Doctor
  ================================= */

  const handleViewDoctor = (doctor: Doctor) => {
    navigate(`/doctor/${doctor.id}`);
  };

  /* ================================
     Delete Doctor
  ================================= */

  const handleDeleteDoctor = (id: string) => {
    const doctor = doctors.find(
      (item) => item.id === id
    );

    if (!doctor) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete Dr. ${doctor.firstName} ${doctor.lastName}?`
    );

    if (!confirmed) {
      return;
    }

    setDoctors((prev) =>
      prev.filter((item) => item.id !== id)
    );

    toast.success("Doctor deleted successfully.");
  };

  /* ================================
     Save Doctor
     Handles Add + Edit
  ================================= */

  const handleSaveDoctor = (doctor: Doctor) => {
    setDoctors((prev) => {
      const existingDoctor = prev.some(
        (item) => item.id === doctor.id
      );

      if (existingDoctor) {
        return prev.map((item) =>
          item.id === doctor.id
            ? doctor
            : item
        );
      }

      return [...prev, doctor];
    });
  };

  /* ================================
     Close Modal
  ================================= */

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
  };

  return (
    <div className="space-y-8">

      {/* =================================
          HEADER
      ================================= */}

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

        <div>

          <div className="flex items-center gap-3">

            <div className="rounded-2xl bg-blue-100 p-3">
              <Stethoscope
                size={28}
                className="text-blue-600"
              />
            </div>

            <h1 className="text-4xl font-black text-slate-900">
              Doctors
            </h1>

          </div>

          <p className="mt-3 text-slate-500">
            Manage doctors, specialties,
            departments and availability.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAddDoctor}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <UserPlus size={20} />

          Add Doctor
        </button>

      </div>

      {/* =================================
          STATISTICS
      ================================= */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total */}

        <div className="rounded-3xl bg-white p-6 shadow transition hover:shadow-lg">

          <p className="text-sm font-medium text-slate-500">
            Total Doctors
          </p>

          <h2 className="mt-2 text-4xl font-black text-slate-900">
            {totalDoctors}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Registered doctors
          </p>

        </div>

        {/* On Duty */}

        <div className="rounded-3xl bg-white p-6 shadow transition hover:shadow-lg">

          <p className="text-sm font-medium text-slate-500">
            On Duty
          </p>

          <h2 className="mt-2 text-4xl font-black text-blue-600">
            {onDutyDoctors}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Currently on duty
          </p>

        </div>

        {/* Available */}

        <div className="rounded-3xl bg-white p-6 shadow transition hover:shadow-lg">

          <p className="text-sm font-medium text-slate-500">
            Available
          </p>

          <h2 className="mt-2 text-4xl font-black text-green-600">
            {availableDoctors}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Available for consultations
          </p>

        </div>

        {/* Off Duty */}

        <div className="rounded-3xl bg-white p-6 shadow transition hover:shadow-lg">

          <p className="text-sm font-medium text-slate-500">
            Off Duty
          </p>

          <h2 className="mt-2 text-4xl font-black text-slate-600">
            {offDutyDoctors}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Currently unavailable
          </p>

        </div>

      </div>

      {/* =================================
          SEARCH & FILTER
      ================================= */}

      <DoctorSearch
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        onSearchChange={setSearchTerm}
        onStatusChange={setStatusFilter}
      />

      {/* =================================
          DIRECTORY HEADER
      ================================= */}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h2 className="text-xl font-black text-slate-900">
            Doctor Directory
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredDoctors.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {doctors.length}
            </span>{" "}
            doctors
          </p>

        </div>

        {(searchTerm || statusFilter !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("All");
            }}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Clear filters
          </button>
        )}

      </div>

      {/* =================================
          DOCTOR TABLE
      ================================= */}

      <DoctorTable
        doctors={filteredDoctors}
        onView={handleViewDoctor}
        onEdit={handleEditDoctor}
        onDelete={handleDeleteDoctor}
      />

      {/* =================================
          ADD / EDIT MODAL
      ================================= */}

      <DoctorFormModal
        open={isModalOpen}
        doctor={selectedDoctor}
        onClose={handleCloseModal}
        onSave={handleSaveDoctor}
      />

    </div>
  );
};

export default Doctors;