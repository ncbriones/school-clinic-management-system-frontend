import { api } from "@/api/axios";
import LowStockList from "@/components/low-stock-table";
import LiveClock from "@/components/shared/clock";
import { useAuthContext } from "@/contexts/auth";
import SummaryCard from "@/features/admin/summary-card";
import type { Consultation } from "@/types/consultation";
import type { Medicine } from "@/types/medicine";
import type { Nurse } from "@/types/user";
import { useEffect, useState } from "react";

type Inventory = Medicine;

const AdminDashboard = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [nurses, setNurses] = useState<Nurse[]>([]);

  const { name } = useAuthContext();

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        const [consultationsRes, medicinesRes, nursesRes] = await Promise.all([
          api.get<Consultation[]>("/api/consultations"),
          api.get<Medicine[]>("/api/medicines"),
          api.get<Nurse[]>("/api/users", {
            params: {
              role: "NURSE",
            },
          }),
        ]);

        setConsultations(consultationsRes.data);
        setInventories(medicinesRes.data);
        setNurses(nursesRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    getDashboardData();
  }, []);

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, {name}. Here&apos;s your clinic overview.
          </p>
        </div>
        <LiveClock />
      </header>

      <section className="mt-7">
        <h2 className="mb-4 text-2xl font-semibold">Overview</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title="Consultations"
            count={consultations.length}
            description="Consultations recorded"
            tone="neutral"
          />
          <SummaryCard
            title="Medicines"
            count={inventories.length}
            description="Items in the clinic inventory"
            tone="blue"
          />
          <SummaryCard
            title="Nurses"
            count={nurses.length}
            description="Registered nurses"
            tone="amber"
          />
        </div>
      </section>

      <section className="mt-7">
        <LowStockList inventories={inventories} />
      </section>
    </div>
  );
};

export default AdminDashboard;
