import Sidebar from "@/features/nurse/nurse-sidebar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-slate-50 font-inter md:flex-row">
      <aside className="w-full shrink-0 md:h-full md:w-64">
        <Sidebar />
      </aside>

      <main className="min-h-0 flex-1 overflow-y-auto bg-slate-50 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
