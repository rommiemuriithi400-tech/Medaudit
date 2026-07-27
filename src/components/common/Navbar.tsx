import { Link, NavLink } from "react-router-dom";
import { Menu, ShieldCheck } from "lucide-react";
import { navigation } from "../../constants/navigation";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              MedAudit
            </h1>

            <p className="text-xs text-slate-500">
              Trust Through Transparency
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600"
                  : "text-slate-700 transition hover:text-blue-600"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <button className="hidden rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 lg:block">
          Request Demo
        </button>

        {/* Mobile Menu Icon */}
        <button className="md:hidden">
          <Menu />
        </button>
      </div>
    </header>
  );
};

export default Navbar;