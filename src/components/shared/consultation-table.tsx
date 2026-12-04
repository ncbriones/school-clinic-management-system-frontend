import { useState } from "react";
import type { Consultation } from "@/types/consultation";
import { formatContactNumber } from "@/utils/format-contact-number";

type ConsultationTableProps = {
  consultations: Consultation[];
};

const formatDate = (dateString?: string | null) => {
  if (!dateString) return "N/A";

  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const ConsultationTable = ({ consultations }: ConsultationTableProps) => {
  const [search, setSearch] = useState("");
  const [diagnosisFilter, setDiagnosisFilter] = useState("all");
  const normalizedSearch = search.trim().toLowerCase();
  const diagnoses = Array.from(
    new Set(
      consultations
        .map((consultation) => consultation.illness?.name)
        .filter((name): name is string => Boolean(name)),
    ),
  ).sort((left, right) => left.localeCompare(right));

  const filteredConsultations = consultations.filter((consultation) => {
    const searchableText = [
      consultation.patient?.firstName,
      consultation.patient?.lastName,
      consultation.patient?.patientContactNumber,
      consultation.illness?.name,
      consultation.reasonOfVisit,
      consultation.medicineGiven?.genericName,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (
      searchableText.includes(normalizedSearch) &&
      (diagnosisFilter === "all" ||
        consultation.illness?.name === diagnosisFilter)
    );
  });

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search patient, diagnosis, medicine..."
          aria-label="Search consultations"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:max-w-sm"
        />
        <select
          value={diagnosisFilter}
          onChange={(event) => setDiagnosisFilter(event.target.value)}
          aria-label="Filter consultations by diagnosis"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        >
          <option value="all">All diagnosis</option>
          {diagnoses.map((diagnosis) => (
            <option key={diagnosis} value={diagnosis}>
              {diagnosis}
            </option>
          ))}
        </select>
      </div>

      {filteredConsultations.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[64rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Patient</th>
                <th className="px-5 py-3 font-semibold">Contact Number</th>
                <th className="px-5 py-3 font-semibold">Diagnosis</th>
                <th className="px-5 py-3 font-semibold">Reason for Visit</th>
                <th className="px-5 py-3 font-semibold">Medicine</th>
                <th className="px-5 py-3 text-right font-semibold">Qty.</th>
                <th className="px-5 py-3 font-semibold">Visit Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredConsultations.map((consultation) => (
                <tr
                  key={consultation.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {consultation.patient
                      ? `${consultation.patient.firstName} ${consultation.patient.lastName}`
                      : "Unknown patient"}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                    {formatContactNumber(
                      consultation.patient?.patientContactNumber,
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {consultation.illness?.name ?? "Not recorded"}
                  </td>
                  <td className="max-w-xs whitespace-normal px-5 py-3.5">
                    {consultation.reasonOfVisit}
                  </td>
                  <td className="px-5 py-3.5">
                    {consultation.medicineGiven?.genericName ?? "None"}
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums">
                    {consultation.medicineQuantityGiven}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    {formatDate(consultation.visitedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
          No consultations match your search and filters.
        </div>
      )}
    </>
  );
};

export default ConsultationTable;
