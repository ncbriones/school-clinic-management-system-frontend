import type { Medicine } from "@/types/medicine";

type InventoryCardProps = {
  inventory: Medicine;
};

const InventoryCard = ({ inventory }: InventoryCardProps) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const isLowStock = inventory.stockQuantity <= inventory.reorderLevel;

  const isExpired = inventory.expiresAt
    ? new Date(inventory.expiresAt) < new Date()
    : false;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div>
        <div className="flex justify-between items-start mb-3 gap-2">
          <h3 className="font-semibold text-lg tracking-tight capitalize text-slate-900">
            {inventory.genericName}
          </h3>
          <div className="flex gap-1.5 shrink-0">
            {isExpired ? (
              <span className="bg-red-600 text-white text-xs py-2 px-3 rounded-md font-semibold font-inter uppercase">
                Expired
              </span>
            ) : isLowStock ? (
              <span className="bg-amber-500 text-slate-900 text-xs py-2 px-3 rounded-md font-semibold font-inter uppercase">
                Low Stock
              </span>
            ) : (
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold uppercase text-emerald-700">
                Valid
              </span>
            )}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm font-medium text-slate-500">
            Inventory Status:
          </p>
          <p
            className={`mt-0.5 text-sm font-semibold tracking-tight ${isLowStock ? "text-amber-700" : "text-slate-900"}`}
          >
            {inventory.stockQuantity}{" "}
            <span className="text-sm font-normal text-slate-500">units available</span>
          </p>
        </div>

        {inventory.treatedIllnesses &&
          inventory.treatedIllnesses.length > 0 && (
            <div className="mt-2 mb-4">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Treated Conditions:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {inventory.treatedIllnesses.map((illness) => (
                  <span
                    key={illness.id}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600"
                  >
                    {illness.name}
                  </span>
                ))}
              </div>
            </div>
          )}
      </div>

      <div className="mt-auto flex flex-col justify-between gap-1 border-t border-slate-200 pt-3 text-xs text-slate-500 sm:flex-row">
        <div>
          <span className="font-semibold text-slate-700">Added Date:</span>{" "}
          {formatDate(inventory.addedAt)}
        </div>
        <div>
          <span className="font-semibold text-slate-700">Expiry Date:</span>{" "}
          <span
            className={isExpired ? "font-bold text-red-700" : "text-slate-500"}
          >
            {formatDate(inventory.expiresAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default InventoryCard;
