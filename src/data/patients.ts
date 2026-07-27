import type { Patient } from "../types/patient";

export const patients: Patient[] = [
  {
    id: "PAT-0001",
    firstName: "Grace",
    lastName: "Wanjiku",
    gender: "Female",
    dateOfBirth: "1995-06-10",
    phone: "0712345678",
    email: "grace@example.com",
    nationalId: "34567890",
    bloodGroup: "O+",
    county: "Nairobi",
    insurance: "SHA",
    status: "Active"
  },
  {
    id: "PAT-0002",
    firstName: "James",
    lastName: "Mwangi",
    gender: "Male",
    dateOfBirth: "1987-02-18",
    phone: "0722334455",
    email: "james@example.com",
    nationalId: "29876543",
    bloodGroup: "A+",
    county: "Kiambu",
    insurance: "Private",
    status: "Discharged",
  },
];