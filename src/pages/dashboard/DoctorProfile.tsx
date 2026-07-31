import { useParams } from "react-router-dom";
import { doctors } from "../../data/doctors";
import {
  Mail,
  Phone,
  Building2,
  GraduationCap,
  Users,
  CalendarDays,
  Award,
  BadgeCheck,
} from "lucide-react";

const DoctorProfile = () => {
  const { id }= useParams();

const doctor = doctors.find((doc) => doc.id === id);

if(!doctor) {
  return(
    <div className="rounded-3xl bg-white p-12 text-centre shadow">
      <h2 className="text-3xl font-bold">
        Doctor Not Found
      </h2>

      <p className="mt-3 text-slate-500">
        The requested doctor does not exist
      </p>
    </div>
  );
}

  return (
    <div className="space-y-8">

      {/* Profile Header */}
      <div className="rounded-3xl bg-white p-8 shadow">

        <div className="flex flex-col gap-8 lg:flex-row">

          <div className="flex h-36 w-36 items-center justify-center rounded-full bg-blue-100 text-5xl font-bold text-blue-700">
            {doctor.firstName[0]}
            {doctor.lastName[0]}
          </div>

          <div className="flex-1">

            <h1 className="text-4xl font-black">
              Dr.{doctor.firstName} {doctor.lastName}
            </h1>

            <p className="mt-2 text-slate-500">
              {doctor.specialty}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">

              <div className="flex items-center gap-3">
                <Mail className="text-blue-600" />
                {doctor.email}
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-blue-600" />
                {doctor.phone}
              </div>

              <div className="flex items-center gap-3">
                <Building2 className="text-blue-600" />
                {doctor.department}
              </div>

              <div className="flex items-center gap-3">
                <BadgeCheck className="text-blue-600" />
                {doctor.licenseNumber}
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl bg-white p-6 shadow">
          <Users className="mb-4 text-blue-600" />
          <h3 className="text-slate-500">
            Patients
          </h3>
          <p className="text-4xl font-black">
            {doctor.patients}
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <CalendarDays className="mb-4 text-green-600" />
          <h3 className="text-slate-500">
            {doctor.patients}
          </h3>
          <p className="text-4xl font-black">
            16
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <GraduationCap className="mb-4 text-purple-600" />
          <h3 className="text-slate-500">
            Experience
          </h3>
          <p className="text-4xl font-black">
            {doctor.experience} yrs
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <Award className="mb-4 text-orange-600" />
          <h3 className="text-slate-500">
            Rating
          </h3>
          <p className="text-4xl font-black">
            4.9
          </p>
        </div>

      </div>

      {/* Two Column */}

      <div className="grid gap-8 lg:grid-cols-2">

        {/* Schedule */}

        <div className="rounded-3xl bg-white p-8 shadow">

          <h2 className="mb-6 text-2xl font-bold">
            Weekly Schedule
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Monday</span>
              <span>08:00 - 17:00</span>
            </div>

            <div className="flex justify-between">
              <span>Tuesday</span>
              <span>08:00 - 17:00</span>
            </div>

            <div className="flex justify-between">
              <span>Wednesday</span>
              <span>08:00 - 17:00</span>
            </div>

            <div className="flex justify-between">
              <span>Thursday</span>
              <span>08:00 - 17:00</span>
            </div>

            <div className="flex justify-between">
              <span>Friday</span>
              <span>08:00 - 15:00</span>
            </div>

          </div>

        </div>

        {/* Recent Consultations */}

        <div className="rounded-3xl bg-white p-8 shadow">

          <h2 className="mb-6 text-2xl font-bold">
            Recent Consultations
          </h2>

          <div className="space-y-5">

            <div className="border-b pb-4">
              <p className="font-semibold">
                Grace Wanjiku
              </p>
              <p className="text-sm text-slate-500">
                Hypertension Review
              </p>
            </div>

            <div className="border-b pb-4">
              <p className="font-semibold">
                James Mwangi
              </p>
              <p className="text-sm text-slate-500">
                Cardiac Assessment
              </p>
            </div>

            <div>
              <p className="font-semibold">
                Faith Njeri
              </p>
              <p className="text-sm text-slate-500">
                ECG Follow-up
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DoctorProfile;