import { NavLink, useNavigate } from "react-router-dom";
import {
  ChartLineIcon,
  FolderUserIcon,
  UsersIcon,
  PillIcon,
} from "@phosphor-icons/react";
import { useAuthContext } from "@/contexts/auth";
import UserCard from "../../components/shared/user-card";
import Modal from "@/components/shared/modal";
import LogoutConfirmationForm from "@/components/shared/logout-confirmation-form";
import { useState } from "react";
import Logo from "@/../public/pateros-doctors-clinic.jpg";

const Sidebar = () => {
  const [isOpenLogoutModal, setIsOpenLogoutModal] = useState<boolean>(false);
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  const getNavLinkClass = (isActive: boolean) =>
    `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-white/70 hover:bg-white/5 hover:text-white"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav
      aria-label="Admin navigation"
      className="flex h-full w-full flex-col bg-primary px-4 py-4 text-white shadow-lg md:py-5"
    >
      <div className="flex items-center gap-3 border-b border-white/10 pb-3 md:pb-5">
        <img
          src={Logo}
          className="h-10 w-10 shrink-0 rounded-sm object-cover"
          alt="Clinic logo"
        />
        <h1 className="text-[16px] font-semibold leading-5 tracking-normal">
          <span className="block whitespace-nowrap">Pateros Doctors</span>
          <span className="block whitespace-nowrap">
            Clinic and Diagnostics
          </span>
        </h1>
      </div>
      <div className="mt-3 md:mt-5">
        <UserCard />
      </div>
      <div className="mt-4 md:mt-7">
        <p className="mb-2 hidden px-3 text-[11px] font-semibold uppercase tracking-widest text-white/45 md:block">
          Menu
        </p>
        <ul className="flex flex-row gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
          <li>
            <NavLink
              className={({ isActive }) => getNavLinkClass(isActive)}
              to="/admin/dashboard"
            >
              <ChartLineIcon size={20} />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) => getNavLinkClass(isActive)}
              to="/admin/nurses"
            >
              <UsersIcon size={20} />
              <span>Nurses</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) => getNavLinkClass(isActive)}
              to="/admin/records"
            >
              <FolderUserIcon size={20} />
              <span>Records</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) => getNavLinkClass(isActive)}
              to="/admin/inventory"
            >
              <PillIcon size={20} />
              <span>Inventory</span>
            </NavLink>
          </li>
        </ul>
      </div>

      <button
        className="mt-3 rounded-lg border border-white/10 px-3 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:mt-auto"
        onClick={() => setIsOpenLogoutModal(true)}
      >
        Logout
      </button>
      <Modal
        title="Confirm Logout"
        isOpen={isOpenLogoutModal}
        onClose={() => setIsOpenLogoutModal(false)}
      >
        <LogoutConfirmationForm
          onClose={() => setIsOpenLogoutModal(false)}
          onConfirm={handleLogout}
        />
      </Modal>
    </nav>
  );
};

export default Sidebar;
