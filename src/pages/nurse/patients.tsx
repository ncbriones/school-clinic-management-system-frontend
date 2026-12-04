import { api } from "@/api/axios";
import Modal from "@/components/shared/modal";
import AddPatientForm from "@/features/nurse/add-patient-form";
import AddConsultationForm from "@/features/nurse/add-consultation-form";
import type { Patient } from "@/types/patient";
import { formatContactNumber } from "@/utils/format-contact-number";
import { useEffect, useState } from "react";

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isAddPatientModalOpen, setIsAddPatientModalOpen] =
    useState<boolean>(false);

  const [selectedPatientForConsult, setSelectedPatientForConsult] =
    useState<Patient | null>(null);
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");

  const fetchPatients = async () => {
    try {
      const response = await api.get<Patient[]>("/api/patients");
      setPatients(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePatientSubmit = () => {
    fetchPatients();
    setIsAddPatientModalOpen(false);
  };

  const handleConsultationSubmit = () => {
    fetchPatients();
    setSelectedPatientForConsult(null);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const normalizedSearch = search.trim().toLowerCase();
  const genders = Array.from(
    new Set(patients.map((patient) => patient.gender).filter(Boolean)),
  ).sort((left, right) => left.localeCompare(right));
  const filteredPatients = patients.filter((patient) => {
    const fullName = `${patient.firstName} ${patient.lastName}`.toLowerCase();
    return (
      (fullName.includes(normalizedSearch) ||
        patient.patientContactNumber.toLowerCase().includes(normalizedSearch) ||
        patient.emergencyContactNumber.toLowerCase().includes(normalizedSearch)) &&
      (genderFilter === "all" || patient.gender.toLowerCase() === genderFilter)
    );
  });

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="mb-7 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Manage Patients
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and add patients who visit the clinic.
          </p>
        </div>
        <button
          onClick={() => setIsAddPatientModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-md px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          + Add Patient
        </button>
      </header>
      <Modal
        title="Add New Patient"
        isOpen={isAddPatientModalOpen}
        onClose={() => setIsAddPatientModalOpen(false)}
      >
        <AddPatientForm
          onClose={() => setIsAddPatientModalOpen(false)}
          onSuccess={handlePatientSubmit}
        />
      </Modal>

      {patients.length > 0 ? (
        <>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient by name or contact number"
              aria-label="Search patients"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:max-w-sm"
            />
            <select
              value={genderFilter}
              onChange={(event) => setGenderFilter(event.target.value)}
              aria-label="Filter patients by gender"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            >
              <option value="all">All gender</option>
              {genders.map((gender) => (
                <option key={gender} value={gender.toLowerCase()}>
                  {gender.charAt(0).toUpperCase() + gender.slice(1)}
                </option>
              ))}
            </select>
          </div>
          {filteredPatients.length > 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <th className="w-[34%] px-2 py-3 font-semibold sm:px-3 md:w-[13%]">
                      Patient
                    </th>
                    <th className="hidden w-[10%] px-2 py-3 font-semibold sm:px-3 md:table-cell">
                      Date of Birth
                    </th>
                    <th className="w-[22%] px-2 py-3 font-semibold sm:px-3 md:w-[17%]">
                      Contact
                    </th>
                    <th className="w-[22%] px-2 py-3 font-semibold sm:px-3 md:w-[17%]">
                      Emergency Contact
                    </th>
                    <th className="hidden w-[9%] px-2 py-3 font-semibold sm:px-3 md:table-cell">
                      Gender
                    </th>
                    <th className="hidden w-[14%] px-2 py-3 text-right font-semibold sm:px-3 md:table-cell">
                      Total Consultations
                    </th>
                    <th className="w-[22%] px-1 py-3 text-center font-semibold sm:px-2 md:w-[20%]">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPatients.map((patient) => {
                    const consultationCount = patient.consultations
                      ? patient.consultations.length
                      : 0;
                    const capitalizeText = (text: string) => {
                      if (!text) return "";
                      return (
                        text.charAt(0).toUpperCase() +
                        text.slice(1).toLowerCase()
                      );
                    };
                    return (
                      <tr
                        key={patient.id}
                        className="transition-colors hover:bg-slate-50"
                      >
                        <td className="break-words px-2 py-3.5 font-medium text-slate-900 sm:px-3">
                          <span>
                            {`${capitalizeText(patient.firstName)} ${capitalizeText(patient.lastName)}`}
                          </span>
                          <span className="mt-1 block text-[10px] font-normal text-slate-500 md:hidden">
                            {new Date(
                              `${patient.dateOfBirth}T00:00:00`,
                            ).toLocaleDateString()}{" "}
                            · {capitalizeText(patient.gender)} ·{" "}
                            {consultationCount} visits
                          </span>
                        </td>
                        <td className="hidden whitespace-nowrap px-2 py-3.5 text-slate-600 sm:px-3 md:table-cell">
                          {new Date(
                            `${patient.dateOfBirth}T00:00:00`,
                          ).toLocaleDateString()}
                        </td>
                        <td className="break-all px-2 py-3.5 text-slate-600 sm:px-3">
                          {formatContactNumber(patient.patientContactNumber)}
                        </td>
                        <td className="break-all px-2 py-3.5 text-slate-600 sm:px-3">
                          {formatContactNumber(patient.emergencyContactNumber)}
                        </td>
                        <td className="hidden px-2 py-3.5 text-slate-600 sm:px-3 md:table-cell">
                          {capitalizeText(patient.gender)}
                        </td>
                        <td className="hidden px-2 py-3.5 text-right text-slate-700 sm:px-3 md:table-cell">
                          {consultationCount}
                        </td>
                        <td className="px-1 py-3.5 text-center sm:px-3">
                          <button
                            onClick={() =>
                              setSelectedPatientForConsult(patient)
                            }
                            className="rounded-lg bg-blue-600 px-2 py-1.5 text-[10px] font-semibold text-white transition-colors hover:bg-blue-700 sm:px-3 sm:text-xs"
                          >
                            <span className="sm:hidden">Start</span>
                            <span className="hidden sm:inline">
                              Start Consultation
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
              No patients match your search and filters.
            </div>
          )}
        </>
      ) : (
        <div className="w-full rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          There are currently no student patient records available as of this
          moment.
        </div>
      )}

      <Modal
        title={`New Consultation: ${selectedPatientForConsult ? `${selectedPatientForConsult.firstName} ${selectedPatientForConsult.lastName}` : ""}`}
        isOpen={selectedPatientForConsult !== null}
        onClose={() => setSelectedPatientForConsult(null)}
      >
        {selectedPatientForConsult && (
          <AddConsultationForm
            patientId={selectedPatientForConsult.id}
            onClose={() => setSelectedPatientForConsult(null)}
            onSuccess={handleConsultationSubmit}
          />
        )}
      </Modal>
    </div>
  );
};

export default Patients;
