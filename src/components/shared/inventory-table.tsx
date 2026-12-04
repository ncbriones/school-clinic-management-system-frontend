import { CaretDownIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Medicine } from "@/types/medicine";

type InventoryTableProps = {
  inventories: Medicine[];
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "N/A";

  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

type StockStatus = "in-stock" | "low-stock" | "out-of-stock" | "expired";
type InventoryFilter = "all" | StockStatus;

const getInventoryStatus = (medicine: Medicine): StockStatus => {
  if (medicine.expiresAt && new Date(medicine.expiresAt) < new Date()) {
    return "expired";
  }
  if (medicine.stockQuantity === 0) return "out-of-stock";
  if (medicine.stockQuantity <= medicine.reorderLevel) return "low-stock";
  return "in-stock";
};

const InventoryTable = ({ inventories }: InventoryTableProps) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InventoryFilter>("all");
  const normalizedSearch = search.trim().toLowerCase();

  const filteredInventories = inventories.filter((medicine) => {
    const matchesSearch =
      !normalizedSearch ||
      medicine.genericName.toLowerCase().includes(normalizedSearch) ||
      (medicine.treatedIllnesses ?? []).some((illness) =>
        illness.name.toLowerCase().includes(normalizedSearch),
      );

    return (
      matchesSearch &&
      (statusFilter === "all" || getInventoryStatus(medicine) === statusFilter)
    );
  });

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search medicines or conditions..."
          aria-label="Search medicines"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:max-w-sm"
        />
        <div className="relative w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(event) => {
              const value = event.target.value;
              if (
                value === "all" ||
                value === "in-stock" ||
                value === "low-stock" ||
                value === "out-of-stock" ||
                value === "expired"
              ) {
                setStatusFilter(value);
              }
            }}
            aria-label="Filter medicines by stock status"
            className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pl-3 pr-10 text-sm text-slate-700 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:w-auto"
          >
            <option value="all">All</option>
            <option value="in-stock">In stock</option>
            <option value="low-stock">Low stock</option>
            <option value="out-of-stock">Out of stock</option>
            <option value="expired">Expired</option>
          </select>
          <CaretDownIcon
            aria-hidden="true"
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>
      </div>

      {filteredInventories.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Medicine</th>
                <th className="px-5 py-3 text-right font-semibold">Stock</th>
                <th className="px-5 py-3 text-right font-semibold">Reorder</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Added</th>
                <th className="px-5 py-3 font-semibold">Expiry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredInventories.map((medicine) => {
                const status = getInventoryStatus(medicine);
                const statusLabel = {
                  "in-stock": "In stock",
                  "low-stock": "Low stock",
                  "out-of-stock": "Out of stock",
                  expired: "Expired",
                }[status];
                const statusClass =
                  status === "expired" || status === "out-of-stock"
                    ? "bg-red-50 text-red-700"
                    : status === "low-stock"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-emerald-50 text-emerald-700";

                return (
                  <tr
                    key={medicine.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="px-5 py-3.5 font-medium capitalize text-slate-900">
                      {medicine.genericName}
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums">
                      {medicine.stockQuantity}
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums">
                      {medicine.reorderLevel}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusClass}`}
                      >
                        {statusLabel}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      {formatDate(medicine.addedAt)}
                    </td>
                    <td
                      className={`whitespace-nowrap px-5 py-3.5 ${status === "expired" ? "font-medium text-red-700" : ""}`}
                    >
                      {formatDate(medicine.expiresAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
          No medicines match your search and filters.
        </div>
      )}
    </>
  );
};

export default InventoryTable;
