export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  gender: "Male" | "Female";
  dateOfBirth: string;
  phone: string;
  email: string;
  nationalId: string;
  bloodGroup: string;
  county: string;
  insurance: string;
  status: "Active" | "Discharged";
}