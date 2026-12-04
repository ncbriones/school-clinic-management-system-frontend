import { api } from "@/api/axios";
import InventoryTable from "@/components/shared/inventory-table";
import type { Medicine } from "@/types/medicine";
import { useEffect, useState } from "react";

const AdminInventory = () => {
  const [inventories, setInventories] = useState<Medicine[]>([]);

  useEffect(() => {
    const fetchInventories = async () => {
      const response = await api.get<Medicine[]>("/api/medicines");

      setInventories(response.data);
    };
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
            View and monitor all inventory of medicines
          </p>
        </div>
      </header>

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

export default AdminInventory;
