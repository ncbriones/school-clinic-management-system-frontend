import LiveClock from "@/components/shared/clock";
import { useAuthContext } from "@/contexts/auth";

const DoctorDashboard = () => {
  const { name } = useAuthContext();

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Doctor Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, {name}.
          </p>
        </div>
        <LiveClock />
      </header>
    </div>
  );
};

export default DoctorDashboard;
