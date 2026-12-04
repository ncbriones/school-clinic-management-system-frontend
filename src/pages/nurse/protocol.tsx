import { api } from "@/api/axios";
import Modal from "@/components/shared/modal";
import AddTreatmentForm from "@/features/nurse/add-treatment-form";
import AddIllnessForm from "@/features/nurse/add-illness-form";
import type { Illness } from "@/types/illness";
import { useEffect, useState } from "react";

type TreatmentFilter = "all" | "with" | "without";

const Protocol = () => {
  const [illnesses, setIllnesses] = useState<Illness[]>([]);
  const [search, setSearch] = useState("");
  const [treatmentFilter, setTreatmentFilter] =
    useState<TreatmentFilter>("all");

  const [isAddIllnessModalOpen, setIsAddIllnessModalOpen] =
    useState<boolean>(false);
  const [selectedIllness, setSelectedIllness] = useState<Illness | null>(null);

  const fetchIllnesses = async () => {
    const response = await api.get<Illness[]>("/api/illnesses");

    setIllnesses(response.data);
  };

  useEffect(() => {
    fetchIllnesses();
  }, []);

  const handleRefresh = () => {
    fetchIllnesses();
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredIllnesses = illnesses.filter((illness) => {
    const matchesSearch =
      illness.name.toLowerCase().includes(normalizedSearch) ||
      illness.recommendedMedicines.some((medicine) =>
        medicine.genericName.toLowerCase().includes(normalizedSearch),
      );
    const hasTreatments = illness.recommendedMedicines.length > 0;
    const matchesTreatmentFilter =
      treatmentFilter === "all" ||
      (treatmentFilter === "with" && hasTreatments) ||
      (treatmentFilter === "without" && !hasTreatments);

    return matchesSearch && matchesTreatmentFilter;
  });

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="mb-7 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Manage Illnesses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Add medical diagnosis and configure their recommended treatment.
          </p>
        </div>
        <button
          onClick={() => setIsAddIllnessModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-md px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          + Add Illness
        </button>
      </header>
      <Modal
        title="Add Illness"
        isOpen={isAddIllnessModalOpen}
        onClose={() => setIsAddIllnessModalOpen(false)}
      >
        <AddIllnessForm
          onClose={() => setIsAddIllnessModalOpen(false)}
          onSuccess={() => fetchIllnesses()}
        />
      </Modal>
      {illnesses.length > 0 ? (
        <>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search diagnosis"
              aria-label="Search illnesses"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:max-w-sm"
            />
            <select
              value={treatmentFilter}
              onChange={(event) => {
                const value = event.target.value;
                if (
                  value === "all" ||
                  value === "with" ||
                  value === "without"
                ) {
                  setTreatmentFilter(value);
                }
              }}
              aria-label="Filter illnesses by treatment"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            >
              <option value="all">All diagnoses</option>
              <option value="with">With treatments</option>
              <option value="without">Without treatments</option>
            </select>
          </div>
          {filteredIllnesses.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[42rem] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Diagnosis</th>
                    <th className="px-5 py-3 font-semibold">
                      Recommended Treatments
                    </th>
                    <th className="px-5 py-3 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredIllnesses.map((illness) => (
                    <tr
                      key={illness.id}
                      className="transition-colors hover:bg-slate-50"
                    >
                      <td className="px-5 py-3.5 font-medium capitalize text-slate-900">
                        {illness.name}
                      </td>
                      <td className="px-5 py-3.5">
                        {illness.recommendedMedicines.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {illness.recommendedMedicines.map((medicine) => (
                              <span
                                key={medicine.id}
                                className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                              >
                                {medicine.genericName}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-500">None added</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedIllness(illness)}
                          className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                          Add Treatment
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
              No illnesses match your search and filters.
            </div>
          )}
        </>
      ) : (
        <div className="w-full rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          No illnesses have been added yet.
        </div>
      )}
      <Modal
        title={`Add Treatment${selectedIllness ? ` for ${selectedIllness.name}` : ""}`}
        isOpen={selectedIllness !== null}
        onClose={() => setSelectedIllness(null)}
      >
        {selectedIllness && (
          <AddTreatmentForm
            illness={selectedIllness}
            onClose={() => setSelectedIllness(null)}
            onSuccess={handleRefresh}
          />
        )}
      </Modal>
    </div>
  );
};

export default Protocol;
