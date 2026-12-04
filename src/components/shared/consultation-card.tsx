import type { Consultation } from "@/types/consultation";
import { formatContactNumber } from "@/utils/format-contact-number";

type ConsultationCardProps = {
  consultation: Consultation;
};

const ConsultationCard = ({ consultation }: ConsultationCardProps) => {
  // Helper to ensure first letter is capitalized for names and categories
  const capitalizeText = (text: string) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };

  // Format date strings cleanly (e.g., Nov 9, 2026)
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Safely structure full student name
  const patientName = consultation.patient
    ? `${capitalizeText(consultation.patient.firstName)} ${capitalizeText(consultation.patient.lastName)}`
    : "Unknown Student";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-6">
      <div className="mb-4 border-b border-slate-200 pb-3">
        <h2 className="text-lg font-semibold tracking-tight capitalize text-slate-900">
          {patientName}
        </h2>
        <p className="mt-1 text-xs font-medium tracking-wide text-slate-500">
          Contact Number: {formatContactNumber(
            consultation.patient?.patientContactNumber,
          )}
        </p>
      </div>

      <div className="space-y-3.5">
        <div>
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Diagnosis:
          </p>
          <p className="text-sm font-semibold capitalize text-slate-900">
            {consultation.illness?.name || "No diagnosis logged"}
          </p>
        </div>

        <div>
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Reason of Visit:
          </p>
          <p className="break-words text-sm text-slate-700">
            {consultation.reasonOfVisit}
          </p>
        </div>

        <div>
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Medicine Given:
          </p>
          {consultation.medicineGiven ? (
            <p className="text-sm font-semibold capitalize text-slate-900">
              {consultation.medicineGiven.genericName}{" "}
              <span className="ml-1 text-sm font-normal text-slate-600">
                ({"Qty. "}
                {consultation.medicineQuantityGiven})
              </span>
            </p>
          ) : (
            <p className="text-sm italic text-slate-500">None dispensed</p>
          )}
        </div>

        {/* Row 4: Visit Date at the Bottom */}
        <div>
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Visit Date:
          </p>
          <p className="text-sm text-slate-700">
            {formatDate(consultation.visitedAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConsultationCard;
