import {
  LayoutDashboard,
  Users,
  UserCog,
  CalendarDays,
  FlaskConical,
  Pill,
  CreditCard,
  FileText,
  ShieldCheck,
  BarChart3,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    section: "Overview",
    items: [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    section: "Patients",
    items: [
      {
        title: "Patients",
        path: "/patients",
        icon: Users,
      },
      {
        title: "Doctors",
        path: "/doctors",
        icon: UserCog,
      },
      {
        title: "Appointments",
        path: "/appointments",
        icon: CalendarDays,
      },
    ],
  },
  {
    section: "Clinical",
    items: [
      {
        title: "Laboratory",
        path: "/laboratory",
        icon: FlaskConical,
      },
      {
        title: "Pharmacy",
        path: "/pharmacy",
        icon: Pill,
      },
    ],
  },
  {
    section: "Finance",
    items: [
      {
        title: "Claims",
        path: "/claims",
        icon: FileText,
      },
      {
        title: "Billing",
        path: "/billing",
        icon: CreditCard,
      },
    ],
  },
  {
    section: "Governance",
    items: [
      {
        title: "Audit Logs",
        path: "/audit",
        icon: ShieldCheck,
      },
      {
        title: "Reports",
        path: "/reports",
        icon: BarChart3,
      },
    ],
  },
  {
    section: "System",
    items: [
      {
        title: "Settings",
        path: "/settings",
        icon: Settings,
      },
    ],
  },
];