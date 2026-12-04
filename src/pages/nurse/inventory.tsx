import { api } from "@/api/axios";
import InventoryTable from "@/components/shared/inventory-table";
import Modal from "@/components/shared/modal";
import AddMedicineForm from "@/features/nurse/add-medicine-form";
import type { Medicine } from "@/types/medicine";
import { useEffect, useState } from "react";

const Inventory = () => {
  const [inventories, setInventories] = useState<Medicine[]>([]);

  const [isAddMedicineModalOpen, setIsAddMedicineModalOpen] =
    useState<boolean>(false);

  const fetchInventories = async () => {
    const response = await api.get<Medicine[]>("/api/medicines");

    setInventories(response.data);
  };

  useEffect(() => {
    fetchInventories();
  }, []);

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="mb-7 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Medicine Inventory
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Add and monitor all inventory of medicines
          </p>
        </div>
        <button
          onClick={() => setIsAddMedicineModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-md px-4 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          + Add Medicine
        </button>
      </header>
        <Modal
          title="Add Medicine"
          isOpen={isAddMedicineModalOpen}
          onClose={() => setIsAddMedicineModalOpen(false)}
        >
          <AddMedicineForm
            onClose={() => setIsAddMedicineModalOpen(false)}
            onSuccess={() => fetchInventories()}
          />
        </Modal>

      {inventories.length > 0 ? (
        <InventoryTable inventories={inventories} />
      ) : (
        <div className="w-full rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          No medicines in the inventory is found as of the moment.
        </div>
      )}
    </div>
  );
};

export default Inventory;
