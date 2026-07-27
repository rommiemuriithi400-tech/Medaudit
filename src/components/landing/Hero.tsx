import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-900 text-white">
      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full border border-blue-400 px-4 py-2 text-sm">
          Auditable Healthcare Platform
        </span>

        <h1 className="mt-8 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
          Healthcare Records
          <span className="text-blue-400"> You Can Trust</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-slate-300">
          Every patient record, prescription, laboratory result and
          insurance claim is protected by an immutable audit trail.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-700">
            Request Demo
          </button>

          <button className="flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4">
            View Architecture
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;