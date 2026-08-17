import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import type { Patient } from "../../types/patient";

type Props = {
  open: boolean;
  patient: Patient | null;
  onClose: () => void;
  onSave: (patient: Patient) => void;
};

const emptyForm = {
  firstName: "",
  lastName: "",
  gender: "Male" as Patient["gender"],
  dateOfBirth: "",
  phone: "",
  email: "",
  nationalId: "",
  bloodGroup: "",
  county: "",
  insurance: "",
  status: "Active" as Patient["status"],
};

const PatientFormModal = ({
  open,
  patient,
  onClose,
  onSave,
}: Props) => {
  const [form, setForm] = useState(emptyForm);

  const isEditing = Boolean(patient);

  useEffect(() => {
    if (patient) {
      setForm({
        firstName: patient.firstName,
        lastName: patient.lastName,
        gender: patient.gender,
        dateOfBirth: patient.dateOfBirth,
        phone: patient.phone,
        email: patient.email,
        nationalId: patient.nationalId,
        bloodGroup: patient.bloodGroup,
        county: patient.county,
        insurance: patient.insurance,
        status: patient.status,
      });
    } else {
      setForm(emptyForm);
    }
  }, [patient, open]);

  if (!open) {
    return null;
  }

  const handleChange = (
    field: keyof typeof form,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.phone.trim() ||
      !form.nationalId.trim() ||
      !form.dateOfBirth
    ) {
      toast.error(
        "Please complete all required fields.",
      );
      return;
    }

    const patientToSave: Patient = {
      id:
        patient?.id ||
        `PAT-${String(Date.now()).slice(-6)}`,

      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      gender: form.gender,
      dateOfBirth: form.dateOfBirth,
      phone: form.phone.trim(),
      email: form.email.trim(),
      nationalId: form.nationalId.trim(),
      bloodGroup: form.bloodGroup,
      county: form.county.trim(),
      insurance: form.insurance.trim(),
      status: form.status,
    };

    onSave(patientToSave);

    toast.success(
      isEditing
        ? "Patient updated successfully."
        : "Patient added successfully.",
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

          <div>
            <h2 className="text-2xl font-black text-slate-900">
              {isEditing
                ? "Edit Patient"
                : "Add Patient"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {isEditing
                ? "Update the patient's information."
                : "Create a new patient record."}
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

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="overflow-y-auto px-6 py-6"
        >

          <div className="grid gap-5 md:grid-cols-2">

            {/* First Name */}

            <FormField
              label="First Name"
              required
            >
              <input
                value={form.firstName}
                onChange={(e) =>
                  handleChange(
                    "firstName",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="First name"
              />
            </FormField>

            {/* Last Name */}

            <FormField
              label="Last Name"
              required
            >
              <input
                value={form.lastName}
                onChange={(e) =>
                  handleChange(
                    "lastName",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="Last name"
              />
            </FormField>

            {/* Gender */}

            <FormField
              label="Gender"
              required
            >
              <select
                value={form.gender}
                onChange={(e) =>
                  handleChange(
                    "gender",
                    e.target.value,
                  )
                }
                className="input"
              >
                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>
              </select>
            </FormField>

            {/* Date of Birth */}

            <FormField
              label="Date of Birth"
              required
            >
              <input
                type="date"
                value={form.dateOfBirth}
                onChange={(e) =>
                  handleChange(
                    "dateOfBirth",
                    e.target.value,
                  )
                }
                className="input"
              />
            </FormField>

            {/* Phone */}

            <FormField
              label="Phone"
              required
            >
              <input
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  handleChange(
                    "phone",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="07XXXXXXXX"
              />
            </FormField>

            {/* Email */}

            <FormField label="Email">
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  handleChange(
                    "email",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="patient@example.com"
              />
            </FormField>

            {/* National ID */}

            <FormField
              label="National ID"
              required
            >
              <input
                value={form.nationalId}
                onChange={(e) =>
                  handleChange(
                    "nationalId",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="National ID number"
              />
            </FormField>

            {/* Blood Group */}

            <FormField label="Blood Group">
              <select
                value={form.bloodGroup}
                onChange={(e) =>
                  handleChange(
                    "bloodGroup",
                    e.target.value,
                  )
                }
                className="input"
              >
                <option value="">
                  Select Blood Group
                </option>

                <option value="A+">
                  A+
                </option>

                <option value="A-">
                  A-
                </option>

                <option value="B+">
                  B+
                </option>

                <option value="B-">
                  B-
                </option>

                <option value="AB+">
                  AB+
                </option>

                <option value="AB-">
                  AB-
                </option>

                <option value="O+">
                  O+
                </option>

                <option value="O-">
                  O-
                </option>
              </select>
            </FormField>

            {/* County */}

            <FormField label="County">
              <input
                value={form.county}
                onChange={(e) =>
                  handleChange(
                    "county",
                    e.target.value,
                  )
                }
                className="input"
                placeholder="County"
              />
            </FormField>

            {/* Insurance */}

            <FormField label="Insurance">
              <select
                value={form.insurance}
                onChange={(e) =>
                  handleChange(
                    "insurance",
                    e.target.value,
                  )
                }
                className="input"
              >
                <option value="">
                  Select Insurance
                </option>

                <option value="SHA">
                  SHA
                </option>

                <option value="Private">
                  Private
                </option>

                <option value="NHIF">
                  NHIF
                </option>

                <option value="Jubilee">
                  Jubilee
                </option>

                <option value="AAR">
                  AAR
                </option>

                <option value="Britam">
                  Britam
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </FormField>

            {/* Status */}

            <FormField label="Status">
              <select
                value={form.status}
                onChange={(e) =>
                  handleChange(
                    "status",
                    e.target.value,
                  )
                }
                className="input"
              >
                <option value="Active">
                  Active
                </option>

                <option value="Discharged">
                  Discharged
                </option>
              </select>
            </FormField>

          </div>

          {/* Footer */}

          <div className="mt-8 flex justify-end gap-3 border-t border-slate-200 pt-6">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              {isEditing
                ? "Update Patient"
                : "Save Patient"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

/* ======================================================
   FORM FIELD
====================================================== */

type FormFieldProps = {
  label: string;
  required?: boolean;
  children: React.ReactNode;
};

const FormField = ({
  label,
  required,
  children,
}: FormFieldProps) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      {children}
    </div>
  );
};

export default PatientFormModal;