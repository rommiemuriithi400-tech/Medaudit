import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import { auditEvents } from "../../data/auditEvents";

const AuditTimeline = () => {
  return (
    <section className="bg-slate-950 py-28 text-white">
      <div className="mx-auto max-w-6xl px-6">

        <SectionTitle
          badge="Audit Engine"
          title="Every Action Leaves a Permanent Trail"
          subtitle="Every change made within MedAudit is automatically recorded, timestamped and linked to a tamper-evident audit chain."
        />

        <div className="relative mt-20">

          <div className="absolute left-6 top-0 h-full w-1 rounded bg-blue-700" />

          <div className="space-y-10">

            {auditEvents.map((event, index) => {

              const Icon = event.icon;

              return (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.12,
                  }}
                  className="relative flex gap-8"
                >

                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600">

                    <Icon size={22} />

                  </div>

                  <div className="flex-1 rounded-3xl bg-slate-900 p-6 shadow-xl">

                    <div className="flex flex-wrap items-center justify-between gap-4">

                      <div>

                        <p className="text-sm text-slate-400">
                          {event.time}
                        </p>

                        <h3 className="mt-1 text-xl font-bold">
                          {event.action}
                        </h3>

                        <p className="mt-2 text-slate-300">
                          {event.role}
                        </p>

                      </div>

                      <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-400">

                        {event.status}

                      </span>

                    </div>

                    <div className="mt-6 rounded-xl bg-slate-800 p-4">

                      <p className="text-xs uppercase tracking-wider text-slate-400">

                        Hash

                      </p>

                      <code className="mt-2 block text-sm text-blue-400">

                        {event.hash}

                      </code>

                    </div>

                  </div>

                </motion.div>

              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default AuditTimeline;