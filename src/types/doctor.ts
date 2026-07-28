export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  gender: "Male" | "Female";
  specialty: string;
  department: string;
  phone: string;
  email: string;
  licenseNumber: string;
  status: "Available" | "Busy" | "Off Duty";
  patients: number;
  experience: number;
}