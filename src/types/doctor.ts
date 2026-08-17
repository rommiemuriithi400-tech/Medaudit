export interface Doctor {
  id: string;

  firstName: string;
  lastName: string;

  specialty: string;
  department: string;

  phone: string;
  email: string;

  licenseNumber: string;

  status:
    | "Available"
    | "On Duty"
    | "Off Duty"
    | "On Leave";

  experience: number;

  room: string;

  bio: string;
}