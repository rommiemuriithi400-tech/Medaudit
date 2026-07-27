import {
  Users,
  FileCheck2,
  Activity,
  ShieldCheck,
} from "lucide-react";

export const monthlyClaims = [
  { month: "Jan", claims: 120 },
  { month: "Feb", claims: 180 },
  { month: "Mar", claims: 240 },
  { month: "Apr", claims: 310 },
  { month: "May", claims: 420 },
  { month: "Jun", claims: 510 },
];

export const dashboardStats = [
  {
    title: "Patients",
    value: "15,284",
    change: "+12%",
    icon: Users,
  },
  {
    title: "Claims",
    value: "1,842",
    change: "+8%",
    icon: FileCheck2,
  },
  {
    title: "Audit Events",
    value: "48,921",
    change: "+18%",
    icon: Activity,
  },
  {
    title: "System Health",
    value: "99.98%",
    change: "Healthy",
    icon: ShieldCheck,
  },
];