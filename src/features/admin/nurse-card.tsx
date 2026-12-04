import type { Nurse } from "@/types/user";

type NurseCardProps = {
  nurse: Nurse;
  handleInitialDelete: (nurse: Nurse) => void;
};

const NurseCard = ({ nurse, handleInitialDelete }: NurseCardProps) => {
  const initials = nurse.name
    ? nurse.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "NU";

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-6">
      <div>
        <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-sm font-bold tracking-wider text-blue-700">
              {initials}
            </div>
            <div>
              <h2 className="text-base font-semibold tracking-tight capitalize text-slate-900">
                {nurse.name}
              </h2>
              <p className="mt-0.5 break-all text-xs font-medium text-slate-500">
                {nurse.email}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
            {nurse.role || "Nurse"}
          </span>
        </div>

        <div className="mb-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            System Privileges:
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Authorized school clinic nurse staff with permission to manage
            inventory, log patients, and add treatment protocols.
          </p>
        </div>
      </div>

      <div className="flex justify-end pt-2 mt-2">
        <button
          onClick={() => handleInitialDelete(nurse)}
          className="text-xs bg-red-800 hover:bg-[#d3111e] mt-3  font-bold px-4 py-2.5 rounded-lg text-white hover:border-transparent transition-all shadow-sm tracking-wide"
        >
          Remove Nurse
        </button>
      </div>
    </div>
  );
};

export default NurseCard;
