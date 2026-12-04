import { api } from "@/api/axios";
import ConsultationTable from "@/components/shared/consultation-table";
import type { Consultation } from "@/types/consultation";
import { useEffect, useState } from "react";

const AdminRecords = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        const response = await api.get<Consultation[]>("/api/consultations");

        setConsultations(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchConsultations();
  }, []);

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="mb-7 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Clinic Consultation Records
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and monitor all patient medical visits and clinic
            consultations.
          </p>
        </div>
      </header>

      {consultations.length > 0 ? (
        <ConsultationTable consultations={consultations} />
      ) : (
        <div className="w-full rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          No school clinic consultation records found as of this moment.
        </div>
      )}
    </div>
  );
};

export default AdminRecords;
