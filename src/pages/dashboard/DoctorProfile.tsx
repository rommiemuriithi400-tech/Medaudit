import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Stethoscope,
  CalendarDays,
  BadgeCheck,
  BriefcaseMedical,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import { doctors } from "../../data/doctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = doctors.find(
    (item) => item.id === id
  );

  /*
   * Doctor not found
   */

  if (!doctor) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-3xl bg-white p-10 text-center shadow">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100">
            <Stethoscope
              size={30}
              className="text-red-600"
            />
          </div>

          <h1 className="mt-5 text-2xl font-black text-slate-900">
            Doctor Not Found
          </h1>

          <p className="mt-2 text-slate-500">
            The doctor you are looking for does not exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/doctors")}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Back to Doctors
          </button>

        </div>
      </div>
    );
  }

  /*
   * Status styles
   */

  const statusStyle =
    doctor.status === "On Duty"
      ? "bg-blue-100 text-blue-700"
      : doctor.status === "Available"
      ? "bg-green-100 text-green-700"
      : doctor.status === "On Leave"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-slate-200 text-slate-700";

  /*
   * Initials
   */

  const initials = `${doctor.firstName.charAt(
    0
  )}${doctor.lastName.charAt(0)}`;

  return (
    <div className="space-y-8">

      {/* =========================
          BACK BUTTON
      ========================= */}

      <button
        type="button"
        onClick={() => navigate("/doctors")}
        className="flex items-center gap-2 rounded-xl px-4 py-2 font-semibold text-slate-600 transition hover:bg-white hover:text-blue-600"
      >
        <ArrowLeft size={20} />
        Back to Doctors
      </button>

      {/* =========================
          PROFILE HEADER
      ========================= */}

      <div className="overflow-hidden rounded-3xl bg-white shadow">

        {/* Cover */}

        <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-800" />

        <div className="px-6 pb-8 md:px-8">

          <div className="-mt-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

            {/* Doctor */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">

              <div className="flex h-32 w-32 items-center justify-center rounded-3xl border-8 border-white bg-blue-100 text-4xl font-black text-blue-600 shadow">
                {initials}
              </div>

              <div className="pb-2">

                <h1 className="text-3xl font-black text-slate-900">
                  Dr. {doctor.firstName}{" "}
                  {doctor.lastName}
                </h1>

                <p className="mt-1 text-lg text-slate-500">
                  {doctor.specialty}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">

                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                    {doctor.department}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${statusStyle}`}
                  >
                    {doctor.status}
                  </span>

                </div>

              </div>

            </div>

            {/* License */}

            <div className="rounded-2xl bg-slate-50 p-4">

              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                License Number
              </p>

              <p className="mt-1 font-bold text-slate-800">
                {doctor.licenseNumber}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          INFORMATION GRID
      ========================= */}

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Contact */}

        <div className="rounded-3xl bg-white p-6 shadow">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-100 p-3">
              <Phone
                size={22}
                className="text-blue-600"
              />
            </div>

            <h2 className="text-xl font-black text-slate-900">
              Contact
            </h2>

          </div>

          <div className="mt-6 space-y-5">

            <div className="flex items-start gap-3">

              <Phone
                size={19}
                className="mt-1 text-slate-400"
              />

              <div>
                <p className="text-sm text-slate-400">
                  Phone
                </p>

                <p className="font-semibold text-slate-700">
                  {doctor.phone}
                </p>
              </div>

            </div>

            <div className="flex items-start gap-3">

              <Mail
                size={19}
                className="mt-1 text-slate-400"
              />

              <div className="min-w-0">

                <p className="text-sm text-slate-400">
                  Email
                </p>

                <p className="break-all font-semibold text-slate-700">
                  {doctor.email}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Professional Information */}

        <div className="rounded-3xl bg-white p-6 shadow">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-emerald-100 p-3">
              <BriefcaseMedical
                size={22}
                className="text-emerald-600"
              />
            </div>

            <h2 className="text-xl font-black text-slate-900">
              Professional
            </h2>

          </div>

          <div className="mt-6 space-y-5">

            <div className="flex items-start gap-3">

              <Stethoscope
                size={19}
                className="mt-1 text-slate-400"
              />

              <div>

                <p className="text-sm text-slate-400">
                  Specialty
                </p>

                <p className="font-semibold text-slate-700">
                  {doctor.specialty}
                </p>

              </div>

            </div>

            <div className="flex items-start gap-3">

              <BadgeCheck
                size={19}
                className="mt-1 text-slate-400"
              />

              <div>

                <p className="text-sm text-slate-400">
                  Experience
                </p>

                <p className="font-semibold text-slate-700">
                  {doctor.experience} years
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Location */}

        <div className="rounded-3xl bg-white p-6 shadow">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-purple-100 p-3">
              <MapPin
                size={22}
                className="text-purple-600"
              />
            </div>

            <h2 className="text-xl font-black text-slate-900">
              Location
            </h2>

          </div>

          <div className="mt-6 space-y-5">

            <div className="flex items-start gap-3">

              <MapPin
                size={19}
                className="mt-1 text-slate-400"
              />

              <div>

                <p className="text-sm text-slate-400">
                  Consultation Room
                </p>

                <p className="font-semibold text-slate-700">
                  Room {doctor.room}
                </p>

              </div>

            </div>

            <div className="flex items-start gap-3">

              <CalendarDays
                size={19}
                className="mt-1 text-slate-400"
              />

              <div>

                <p className="text-sm text-slate-400">
                  Department
                </p>

                <p className="font-semibold text-slate-700">
                  {doctor.department}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          BIOGRAPHY
      ========================= */}

      <div className="rounded-3xl bg-white p-6 shadow md:p-8">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-3">
            <Stethoscope
              size={22}
              className="text-blue-600"
            />
          </div>

          <h2 className="text-xl font-black text-slate-900">
            Professional Biography
          </h2>

        </div>

        <p className="mt-5 leading-7 text-slate-600">
          {doctor.bio ||
            "No professional biography has been added for this doctor yet."}
        </p>

      </div>

      {/* =========================
          ACTIONS
      ========================= */}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">

        <button
          type="button"
          onClick={() => navigate("/appointments")}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <CalendarDays size={19} />
          View Appointments
        </button>

        <button
          type="button"
          onClick={() => navigate("/doctors")}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Doctor Directory
        </button>

      </div>

    </div>
  );
};

export default DoctorProfile;