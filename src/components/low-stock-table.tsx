import type { Medicine } from "@/types/medicine";

type LowStockTableProps = {
  inventories: Medicine[];
};

const LowStockTable = ({ inventories }: LowStockTableProps) => {
  const lowStockItems = inventories.filter(
    (item) => item.stockQuantity <= item.reorderLevel,
  );

  return (
    <section className="w-full rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm md:p-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Low Stock Alert Monitoring
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Medicines that fall below their reorder levels are shown here.
          </p>
        </div>
        {lowStockItems.length > 0 && (
          <span className="w-fit rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
            Low Stock Item Count: {lowStockItems.length}
          </span>
        )}
      </div>

      {lowStockItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <h3 className="text-base font-semibold text-slate-800">
            Sufficient Stocks
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            All medicines in the inventory are fully stocked and safely above
            their required reorder levels.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm text-slate-600">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pt-2 font-semibold">Generic Name</th>
                <th className="pb-3 pt-2 font-semibold">Status</th>
                <th className="pb-3 pt-2 text-right font-semibold">
                  Stock Quantity
                </th>
                <th className="pb-3 pt-2 text-right font-semibold">
                  Reorder Level
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lowStockItems.map((item) => {
                const isOutOfStock = item.stockQuantity === 0;

                return (
                  <tr key={item.id}>
                    <td className="py-3.5 font-medium text-slate-800">
                      {item.genericName}
                    </td>
                    <td className="py-3.5">
                      {isOutOfStock ? (
                        <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                          Out of Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                          Low Stock
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 text-right font-medium text-slate-800">
                      {item.stockQuantity}
                    </td>
                    <td className="py-3.5 text-right font-medium text-slate-800">
                      {item.reorderLevel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default LowStockTable;
