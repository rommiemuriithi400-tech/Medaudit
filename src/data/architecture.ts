import {
  UserPlus,
  ClipboardPlus,
  Stethoscope,
  FlaskConical,
  Pill,
  Receipt,
  ShieldCheck,
  Database,
  BarChart3,
} from "lucide-react";

export const architectureFlow = [
  {
    title: "Patient Registration",
    description: "Reception staff register new patients and verify demographic information.",
    icon: UserPlus,
  },
  {
    title: "Electronic Health Record",
    description: "Patient medical history is stored securely in one central record.",
    icon: ClipboardPlus,
  },
  {
    title: "Doctor Consultation",
    description: "Doctors diagnose patients and update treatment plans.",
    icon: Stethoscope,
  },
  {
    title: "Laboratory",
    description: "Laboratory requests and results are securely attached to the patient record.",
    icon: FlaskConical,
  },
  {
    title: "Pharmacy",
    description: "Medication is prescribed and dispensed with full traceability.",
    icon: Pill,
  },
  {
    title: "Insurance & Billing",
    description: "Claims are processed and reimbursement workflows are tracked.",
    icon: Receipt,
  },
  {
    title: "Audit Engine",
    description: "Every action is recorded with timestamps, user identity and hash verification.",
    icon: ShieldCheck,
  },
  {
    title: "Immutable Audit Log",
    description: "Audit records cannot be silently modified or deleted.",
    icon: Database,
  },
  {
    title: "Analytics Dashboard",
    description: "Administrators monitor performance, compliance and hospital activity in real time.",
    icon: BarChart3,
  },
];