import {
  ShieldCheck,
  FileClock,
  Users,
  Hospital,
  Database,
  BarChart3,
} from "lucide-react";

export const features = [
  {
    title: "Immutable Audit Trail",
    description:
      "Every change to a patient record is permanently logged with timestamps and user attribution.",
    icon: ShieldCheck,
  },
  {
    title: "Patient Records",
    description:
      "Manage complete patient histories including diagnoses, prescriptions, admissions and laboratory results.",
    icon: Hospital,
  },
  {
    title: "Claims Management",
    description:
      "Track insurance claims from submission through approval with complete transparency.",
    icon: FileClock,
  },
  {
    title: "Role-Based Access",
    description:
      "Doctors, nurses, pharmacists and administrators each receive permissions tailored to their responsibilities.",
    icon: Users,
  },
  {
    title: "Centralised Database",
    description:
      "Maintain secure and consistent healthcare records across all departments.",
    icon: Database,
  },
  {
    title: "Analytics Dashboard",
    description:
      "Visualise hospital performance, patient trends and operational metrics in real time.",
    icon: BarChart3,
  },
];