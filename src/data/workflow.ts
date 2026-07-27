import {
  UserPlus,
  Stethoscope,
  FlaskConical,
  Pill,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

export const workflow = [
  {
    icon: UserPlus,
    title: "Patient Registration",
    description:
      "Patient demographics and insurance details are securely captured.",
  },
  {
    icon: Stethoscope,
    title: "Clinical Consultation",
    description:
      "Doctors review history, diagnose conditions and update records.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory",
    description:
      "Laboratory requests and results are digitally recorded.",
  },
  {
    icon: Pill,
    title: "Pharmacy",
    description:
      "Prescriptions are dispensed and linked to the patient record.",
  },
  {
    icon: FileCheck2,
    title: "Insurance Claim",
    description:
      "Claims are submitted with complete traceability and approval status.",
  },
  {
    icon: ShieldCheck,
    title: "Audit Verification",
    description:
      "Every action is verified through the immutable audit engine.",
  },
];