import SectionTitle from "../common/SectionTitle";
import { architectureFlow } from "../../data/architecture";
import { motion } from "framer-motion";

const SystemArchitecture = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          badge="System Architecture"
          title="How MedAudit Works"
          subtitle="Every clinical and administrative action passes through an auditable workflow that guarantees accountability."
        />

        <div className="mt-16 flex flex-col items-center gap-8">

          {architectureFlow.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="w-full max-w-3xl"
              >

                <div className="rounded-3xl bg-white p-8 shadow transition hover:shadow-xl">

                  <div className="flex items-start gap-6">

                    <div className="rounded-2xl bg-blue-100 p-4">
                      <Icon
                        className="text-blue-600"
                        size={32}
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>

                  </div>

                </div>

                {index !== architectureFlow.length - 1 && (
                  <div className="flex justify-center py-4">
                    <div className="h-10 w-1 rounded bg-blue-300"></div>
                  </div>
                )}

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default SystemArchitecture;