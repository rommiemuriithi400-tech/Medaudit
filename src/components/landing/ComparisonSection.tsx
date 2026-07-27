import SectionTitle from "../common/SectionTitle";
import { comparisonData } from "../../data/comparison";
import { CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";

const ComparisonSection = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl max-w-7xl px-6">

        <SectionTitle
          badge="Why MedAudit"
          title="A Better Way to Manage Healthcare Records"
          subtitle="Designed around accountability, transparency and operational excellence."
        />

        <div className="mt-16 overflow-hidden rounded-3xl shadow-xl">

          <div className="grid grid-cols-2 bg-slate-900 text-white">

            <div className="p-6 text-center text-xl font-bold">
              Traditional Systems
            </div>

            <div className="bg-blue-700 p-6 text-center text-xl font-bold">
              MedAudit
            </div>

          </div>

          {comparisonData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="grid grid-cols-2 border-b last:border-none"
            >
              <div className="flex items-center gap-3 bg-slate-50 p-6">
                <XCircle className="text-red-500" />
                <span>{item.traditional}</span>
              </div>

              <div className="flex items-center gap-3 bg-white p-6">
                <CheckCircle2 className="text-green-600" />
                <span>{item.medaudit}</span>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;