import type { Patient } from "@/types/patient";
import { formatContactNumber } from "@/utils/format-contact-number";

type PatientCardProps = {
  patient: Patient;
  onStartConsultation: () => void;
};

const PatientCard = ({ patient, onStartConsultation }: PatientCardProps) => {
  const capitalizeText = (text: string) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };

  const consultationCount = patient.consultations
    ? patient.consultations.length
    : 0;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-lg font-semibold tracking-tight capitalize text-slate-900">
            {capitalizeText(patient.firstName)}{" "}
            {capitalizeText(patient.lastName)}
          </h2>
        </div>

        <div className="space-y-3 mb-6">
          <div>
            <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Date of Birth
            </p>
            <p className="text-sm font-medium tracking-wide text-slate-700">
              {new Date(`${patient.dateOfBirth}T00:00:00`).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Gender
            </p>
            <p className="text-sm font-medium tracking-wide text-slate-700">
              {capitalizeText(patient.gender)}
            </p>
          </div>

          <div>
            <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Emergency Contact
            </p>
            <p className="text-sm font-medium tracking-wide text-slate-700">
              {formatContactNumber(patient.emergencyContactNumber)}
            </p>
          </div>

          <div>
            <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Contact Number
            </p>
            <p className="text-sm font-medium tracking-wide text-slate-700">
              {formatContactNumber(patient.patientContactNumber)}
            </p>
          </div>

          <div>
            <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Consultations
            </p>
            <p className="text-sm font-medium tracking-wide text-slate-700">
              {consultationCount}{" "}
              {consultationCount === 0
                ? ""
                : consultationCount === 1
                  ? "consultation"
                  : "consultations"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-3 mt-auto">
        <button
          onClick={onStartConsultation}
          className="text-sm bg-blue-600 font-semibold text-white px-4 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm font-inter tracking-wide"
        >
          + Create Consultation
        </button>
      </div>
    </div>
  );
};

export default PatientCard;
