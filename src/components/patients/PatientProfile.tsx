import {
  Calendar,
  CreditCard,
  Droplets,
  FileText,
  Mail,
  MapPin,
  Phone,
  User,
  X,
} from "lucide-react";

import type { Patient } from "../../types/patient";

type Props = {
  patient: Patient | null;
  open: boolean;
  onClose: () => void;
};

const PatientProfile = ({
  patient,
  open,
  onClose,
}: Props) => {
  if (!open || !patient) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

          <div>
            <p className="text-sm font-semibold text-blue-600">
              Patient Profile
            </p>

            <h2 className="mt-1 text-2xl font-black text-slate-900">
              {patient.firstName}{" "}
              {patient.lastName}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Patient ID: {patient.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            title="Close"
          >
            <X size={24} />
          </button>

        </div>

        {/* Content */}

        <div className="overflow-y-auto p-6">

          {/* Patient Summary */}

          <div className="mb-6 rounded-2xl bg-slate-50 p-5">

            <div className="flex flex-col gap-5 md:flex-row md:items-center">

              {/* Avatar */}

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl font-black text-blue-600">
                {patient.firstName.charAt(0)}
                {patient.lastName.charAt(0)}
              </div>

              {/* Name */}

              <div className="flex-1">

                <h3 className="text-xl font-black text-slate-900">
                  {patient.firstName}{" "}
                  {patient.lastName}
                </h3>

                <p className="mt-1 text-slate-500">
                  {patient.gender} •{" "}
                  {patient.dateOfBirth}
                </p>

              </div>

              {/* Status */}

              <span
                className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${
                  patient.status === "Active"
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {patient.status}
              </span>

            </div>

          </div>

          {/* Personal Information */}

          <section className="mb-6">

            <SectionTitle
              icon={<User size={18} />}
              title="Personal Information"
            />

            <div className="mt-4 grid gap-4 md:grid-cols-2">

              <InfoItem
                label="Full Name"
                value={`${patient.firstName} ${patient.lastName}`}
              />

              <InfoItem
                label="Gender"
                value={patient.gender}
              />

              <InfoItem
                label="Date of Birth"
                value={patient.dateOfBirth}
                icon={<Calendar size={18} />}
              />

              <InfoItem
                label="National ID"
                value={patient.nationalId}
                icon={<CreditCard size={18} />}
              />

            </div>

          </section>

          {/* Contact Information */}

          <section className="mb-6">

            <SectionTitle
              icon={<Phone size={18} />}
              title="Contact Information"
            />

            <div className="mt-4 grid gap-4 md:grid-cols-2">

              <InfoItem
                label="Phone"
                value={patient.phone}
                icon={<Phone size={18} />}
              />

              <InfoItem
                label="Email"
                value={patient.email || "Not provided"}
                icon={<Mail size={18} />}
              />

              <InfoItem
                label="County"
                value={patient.county || "Not provided"}
                icon={<MapPin size={18} />}
              />

            </div>

          </section>

          {/* Medical Information */}

          <section className="mb-6">

            <SectionTitle
              icon={<Droplets size={18} />}
              title="Medical & Insurance Information"
            />

            <div className="mt-4 grid gap-4 md:grid-cols-2">

              <InfoItem
                label="Blood Group"
                value={
                  patient.bloodGroup ||
                  "Not recorded"
                }
                icon={<Droplets size={18} />}
              />

              <InfoItem
                label="Insurance"
                value={
                  patient.insurance ||
                  "Not provided"
                }
                icon={<CreditCard size={18} />}
              />

              <InfoItem
                label="Patient Status"
                value={patient.status}
              />

            </div>

          </section>

          {/* Medical Record Notice */}

          <section>

            <SectionTitle
              icon={<FileText size={18} />}
              title="Medical Record"
            />

            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">

              <FileText
                size={32}
                className="mx-auto text-slate-400"
              />

              <p className="mt-3 font-semibold text-slate-700">
                Medical records
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Clinical history, laboratory results,
                prescriptions and other medical records
                will appear here.
              </p>

            </div>

          </section>

        </div>

        {/* Footer */}

        <div className="flex justify-end border-t border-slate-200 px-6 py-4">

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
};

/* ======================================================
   SECTION TITLE
====================================================== */

type SectionTitleProps = {
  icon: React.ReactNode;
  title: string;
};

const SectionTitle = ({
  icon,
  title,
}: SectionTitleProps) => {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 pb-3">

      <div className="text-blue-600">
        {icon}
      </div>

      <h3 className="font-bold text-slate-900">
        {title}
      </h3>

    </div>
  );
};

/* ======================================================
   INFO ITEM
====================================================== */

type InfoItemProps = {
  label: string;
  value: string;
  icon?: React.ReactNode;
};

const InfoItem = ({
  label,
  value,
  icon,
}: InfoItemProps) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">

      <div className="flex items-center gap-2">

        {icon && (
          <span className="text-slate-400">
            {icon}
          </span>
        )}

        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {label}
        </p>

      </div>

      <p className="mt-2 break-words font-semibold text-slate-800">
        {value}
      </p>

    </div>
  );
};

export default PatientProfile;