import {
  UserPlus,
  Stethoscope,
  FlaskConical,
  Pill,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

export const auditEvents = [
  {
    time: "09:12",
    role: "Receptionist",
    action: "Registered Patient",
    hash: "0xA73F...D81C",
    status: "Verified",
    icon: UserPlus,
  },
  {
    time: "09:24",
    role: "Doctor",
    action: "Updated Diagnosis",
    hash: "0xC98B...F12A",
    status: "Verified",
    icon: Stethoscope,
  },
  {
    time: "09:38",
    role: "Laboratory",
    action: "Uploaded Results",
    hash: "0xD211...A891",
    status: "Verified",
    icon: FlaskConical,
  },
  {
    time: "09:47",
    role: "Pharmacy",
    action: "Dispensed Medication",
    hash: "0xEF93...BB73",
    status: "Verified",
    icon: Pill,
  },
  {
    time: "10:03",
    role: "Insurance",
    action: "Claim Submitted",
    hash: "0x6AA1...5C11",
    status: "Verified",
    icon: FileCheck2,
  },
  {
    time: "10:15",
    role: "Audit Engine",
    action: "Hash Chain Verified",
    hash: "0x8F72...91EE",
    status: "Chain Valid",
    icon: ShieldCheck,
  },
];