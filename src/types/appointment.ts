export interface Appointment {
  id: string;
  patient: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  status:
    | "Confirmed"
    | "Waiting"
    | "Completed"
    | "Cancelled"
    | "Pending"
    | "No Show";
  notes: string;
}