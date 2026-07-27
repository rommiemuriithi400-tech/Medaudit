import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const Login = () => {
  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl">
      <div className="mb-8 text-center">
        <ShieldCheck
          className="mx-auto text-blue-600"
          size={60}
        />

        <h1 className="mt-4 text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="mt-2 text-slate-500">
          Sign in to MedAudit
        </p>
      </div>

      <form className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Email
          </label>

          <input
            type="email"
            className="w-full rounded-xl border p-3"
            placeholder="doctor@hospital.co.ke"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Password
          </label>

          <input
            type="password"
            className="w-full rounded-xl border p-3"
            placeholder="••••••••"
          />
        </div>

        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>

          <Link
            to="/forgot-password"
            className="text-blue-600"
          >
            Forgot Password?
          </Link>
        </div>

        <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;