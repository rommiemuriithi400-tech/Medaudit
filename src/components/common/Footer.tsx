import {
  ShieldCheck,
  LayoutDashboard,
  Activity,
  FileText,
  Building2,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <ShieldCheck
                size={40}
                className="text-blue-500"
              />

              <h2 className="text-3xl font-bold text-white">
                MedAudit
              </h2>
            </div>

            <p className="mt-6 leading-7 text-slate-400">
              MedAudit is a next-generation Hospital Information
              Management System designed to improve transparency,
              accountability and operational excellence through
              immutable audit trails, real-time analytics and secure
              patient record management.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Product
            </h3>

            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <LayoutDashboard
                  size={16}
                  className="text-blue-400"
                />
                Dashboard
              </li>

              <li className="flex items-center gap-2">
                <Activity
                  size={16}
                  className="text-blue-400"
                />
                Patient Records
              </li>

              <li className="flex items-center gap-2">
                <FileText
                  size={16}
                  className="text-blue-400"
                />
                Claims
              </li>

              <li className="flex items-center gap-2">
                <ShieldCheck
                  size={16}
                  className="text-blue-400"
                />
                Audit Trail
              </li>

              <li className="flex items-center gap-2">
                <ChevronRight
                  size={16}
                  className="text-blue-400"
                />
                Analytics
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Company
            </h3>

            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Building2
                  size={16}
                  className="text-blue-400"
                />
                About Us
              </li>

              <li className="flex items-center gap-2">
                <Building2
                  size={16}
                  className="text-blue-400"
                />
                Our Vision
              </li>

              <li className="flex items-center gap-2">
                <ShieldCheck
                  size={16}
                  className="text-blue-400"
                />
                Privacy Policy
              </li>

              <li className="flex items-center gap-2">
                <FileText
                  size={16}
                  className="text-blue-400"
                />
                Terms of Service
              </li>

              <li className="flex items-center gap-2">
                <FileText
                  size={16}
                  className="text-blue-400"
                />
                Documentation
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <MapPin
                  size={18}
                  className="text-blue-400"
                />

                <span>Nairobi, Kenya</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-blue-400"
                />

                <span>info@medaudit.africa</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-blue-400"
                />

                <span>+254 700 000 000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">
              MedAudit
            </span>
            . All Rights Reserved.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Building Trust Through Transparent Healthcare.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
