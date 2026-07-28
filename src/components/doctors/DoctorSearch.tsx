import { Search } from "lucide-react";

const DoctorSearch = () => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow">
      <div className="flex items-center gap-4">
        <Search className="text-slate-400" />

        <input
          type="text"
          placeholder="Search doctor..."
          className="w-full border-none outline-none"
        />
      </div>
    </div>
  );
};

export default DoctorSearch;