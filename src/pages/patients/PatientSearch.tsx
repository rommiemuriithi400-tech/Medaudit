import { Search } from "lucide-react";

const PatientSearch = () => {
  return (
    <div className="relative">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={18}
      />

      <input
        type="text"
        placeholder="Search by patient name, ID or phone..."
        className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4"
      />
    </div>
  );
};

export default PatientSearch;