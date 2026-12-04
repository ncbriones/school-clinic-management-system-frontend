import { useCallback, useEffect, useState } from "react";
import { api } from "@/api/axios";
import type { Nurse } from "@/types/user";
import Modal from "@/components/shared/modal";
import AddNurseForm from "@/features/admin/add-nurse-form";
import DeleteConfirmationForm from "@/features/admin/delete-confirmation-form";

const Nurses = () => {
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [search, setSearch] = useState("");

  const [isDeleteNurseModalOpen, setIsDeleteNurseModalOpen] =
    useState<boolean>(false);
  const [isAddNurseModalOpen, setIsAddNurseModalOpen] =
    useState<boolean>(false);
  const [selectedNurse, setSelectedNurse] = useState<Nurse | null>(null);

  const fetchNurses = useCallback(async () => {
    try {
      const response = await api.get<Nurse[]>("/api/users", {
        params: {
          role: "NURSE",
        },
      });

      setNurses(response.data);
    } catch (error) {
      console.error("Failed to fetch nurse profiles:", error);
    }
  }, []);

  useEffect(() => {
    fetchNurses();
  }, []);

  const handleInitiateDelete = (nurse: Nurse) => {
    setSelectedNurse(nurse);
    setIsDeleteNurseModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedNurse) return;
    try {
      await api.delete(`/api/users/${selectedNurse.id}`);
      setIsDeleteNurseModalOpen(false);
      setSelectedNurse(null);
      await fetchNurses();
    } catch (error) {
      console.error(error);
    }
  };

  const handleRefresh = () => {
    fetchNurses();
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredNurses = nurses.filter(
    (nurse) =>
      nurse.name.toLowerCase().includes(normalizedSearch) ||
      nurse.email.toLowerCase().includes(normalizedSearch),
  );

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="mb-7 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Manage Nurses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor, add, and remove clinic nurses.
          </p>
        </div>
        <button
          onClick={() => setIsAddNurseModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-md px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          + Add Nurse
        </button>
      </header>
      <Modal
        title="Add New Nurse"
        isOpen={isAddNurseModalOpen}
        onClose={() => setIsAddNurseModalOpen(false)}
      >
        <AddNurseForm
          onSuccess={handleRefresh}
          onClose={() => setIsAddNurseModalOpen(false)}
        />
      </Modal>

      {nurses.length > 0 ? (
        <>
          <div className="mb-4">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search nurses by name or email..."
              aria-label="Search nurses"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:max-w-sm"
            />
          </div>
          {filteredNurses.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[54rem] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Nurse</th>
                    <th className="px-5 py-3 font-semibold">Email</th>
                    <th className="px-5 py-3 font-semibold">Role</th>
                    <th className="px-5 py-3 font-semibold">Access</th>
                    <th className="px-5 py-3 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredNurses.map((nurse) => (
                    <tr
                      key={nurse.id}
                      className="transition-colors hover:bg-slate-50"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {nurse.name}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {nurse.email}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                          {nurse.role}
                        </span>
                      </td>
                      <td className="max-w-sm whitespace-normal px-5 py-3.5 text-slate-600">
                        Manage inventory, patients, and treatment protocols
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleInitiateDelete(nurse)}
                          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
              No nurses match your search.
            </div>
          )}
        </>
      ) : (
        <div className="w-full rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          No school clinic nurse staff found as of this moment. Add a nurse to
          manage.
        </div>
      )}

      <Modal
        title={`Remove Nurse ${selectedNurse?.name ?? ""}?`}
        isOpen={isDeleteNurseModalOpen}
        onClose={() => setIsDeleteNurseModalOpen(false)}
      >
        <DeleteConfirmationForm
          itemName={selectedNurse?.name ?? ""}
          onConfirm={handleConfirmDelete}
          onClose={() => setIsDeleteNurseModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default Nurses;
