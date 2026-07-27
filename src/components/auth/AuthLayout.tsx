import { ShieldCheck } from "lucide-react";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-900 text-white items-center justify-center p-16">
        <div className="max-w-md">
          <ShieldCheck
            size={60}
            className="text-blue-400"
          />

          <h1 className="mt-8 text-5xl font-black">
            MedAudit
          </h1>

          <p className="mt-6 text-xl leading-8 text-slate-300">
            Secure Hospital Information Management powered by
            immutable audit trails and complete accountability.
          </p>

          <div className="mt-10 rounded-2xl border border-blue-500/30 bg-white/5 p-6">
            <p className="text-blue-300 font-semibold">
              Every action is recorded.
            </p>

            <p className="mt-2 text-slate-300">
              Every record is verifiable.
            </p>

            <p className="mt-2 text-slate-300">
              Every patient is protected.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex flex-1 items-center justify-center bg-slate-50 p-8">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;