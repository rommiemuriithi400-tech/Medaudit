import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import { statistics } from "../../data/statistics";

const Statistics = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          badge="Platform Overview"
          title="Healthcare Built on Trust"
          subtitle="Every patient interaction, insurance claim and clinical update is backed by an immutable audit trail."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="text-4xl font-black text-slate-900">
                  {item.value}
                </h3>

                <h4 className="mt-2 text-lg font-semibold text-slate-800">
                  {item.label}
                </h4>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Statistics;