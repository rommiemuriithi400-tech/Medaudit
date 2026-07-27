import SectionTitle from "../common/SectionTitle";
import { dashboardStats, monthlyClaims } from "../../data/dashboardData";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";

const DashboardPreview = () => {
  return (
    <section className="bg-slate-100 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          badge="Dashboard"
          title="Monitor Your Hospital in Real Time"
          subtitle="Track operational performance, audit activity and system health from one central dashboard."
        />

        {/* ================= KPI CARDS ================= */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className="rounded-3xl bg-white p-6 shadow transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 text-4xl font-black">
                      {stat.value}
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-blue-100 p-4">
                    <Icon
                      size={30}
                      className="text-blue-600"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    {stat.change}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= CHART + ACTIVITY ================= */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Claims Chart */}
          <div className="rounded-3xl bg-white p-8 shadow lg:col-span-2">
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              Monthly Claims Trend
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyClaims}>
                  <CartesianGrid
                    strokeDasharray="5 5"
                    vertical={false}
                  />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="claims"
                    stroke="#2563eb"
                    strokeWidth={4}
                    dot={{ r: 5 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-3xl bg-white p-8 shadow">
            <h3 className="mb-6 text-xl font-bold">
              Recent Activity
            </h3>

            <div className="space-y-5">
              {[
                ["Patient Registered", "2 minutes ago"],
                ["Diagnosis Updated", "5 minutes ago"],
                ["Laboratory Results Uploaded", "11 minutes ago"],
                ["Medication Dispensed", "18 minutes ago"],
                ["Insurance Claim Submitted", "22 minutes ago"],
              ].map(([title, time]) => (
                <div
                  key={title}
                  className="border-b pb-4 last:border-none"
                >
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-slate-500">{time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= STATUS PANELS ================= */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* System Health */}
          <div className="rounded-3xl bg-white p-8 shadow">
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              System Health
            </h3>

            <div className="space-y-5">
              {[
                ["Database", "Operational"],
                ["API Services", "Operational"],
                ["Authentication", "Operational"],
                ["Notifications", "Online"],
              ].map(([service, status]) => (
                <div
                  key={service}
                  className="flex items-center justify-between"
                >
                  <span>{service}</span>

                  <span className="flex items-center gap-2 font-semibold text-green-600">
                    <span className="h-3 w-3 rounded-full bg-green-500"></span>
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Engine */}
          <div className="rounded-3xl bg-slate-900 p-8 text-white shadow">
            <h3 className="mb-6 text-xl font-bold">
              Audit Engine
            </h3>

            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span>Hash Chain</span>

                <span className="rounded-full bg-green-500/20 px-3 py-1 text-green-400">
                  Verified
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Integrity</span>
                <span className="font-bold">100%</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Log Entries</span>
                <span>48,921</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Tampering</span>

                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-blue-300">
                  None Detected
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Last Verification</span>
                <span>2 min ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;