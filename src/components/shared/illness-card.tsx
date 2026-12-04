import type { Illness } from "@/types/illness";
import Modal from "./modal";
import { useState } from "react";
import AddTreatmentForm from "@/features/nurse/add-treatment-form";

type IllnessCardProps = {
  illness: Illness;
  onSuccess: () => void;
};

const IllnessCard = ({ illness, onSuccess }: IllnessCardProps) => {
  const [isAddTreatmentModalOpen, setIsAddTreatmentModalOpen] =
    useState<boolean>(false);

  const hasTreatments =
    illness.recommendedMedicines && illness.recommendedMedicines.length > 0;

  return (
    <>
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-6">
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-lg font-semibold tracking-tight capitalize text-slate-900">
              {illness.name}
            </h2>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-700">
              Diagnosis
            </span>
          </div>

          <div className="mb-6">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recommended Treatments
            </p>

            {hasTreatments ? (
              <div className="flex flex-wrap gap-2">
                {illness.recommendedMedicines.map((medicine) => (
                  <span
                    key={medicine.id}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium tracking-wide text-blue-800"
                  >
                    {medicine.genericName}
                  </span>
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                No recommended treatments added yet.
              </p>
            )}
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <button
            onClick={() => setIsAddTreatmentModalOpen(true)}
            className="text-sm bg-blue-600 font-bold text-white px-4 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm font-inter tracking-wide flex items-center gap-1"
          >
            <span className="text-sm font-normal">+</span> Add Treatment
          </button>
        </div>
      </div>

      <Modal
        title="Add Treatment"
        isOpen={isAddTreatmentModalOpen}
        onClose={() => setIsAddTreatmentModalOpen(false)}
      >
        <AddTreatmentForm
          onSuccess={onSuccess}
          onClose={() => setIsAddTreatmentModalOpen(false)}
          illness={illness}
        />
      </Modal>
    </>
  );
};

export default IllnessCard;
