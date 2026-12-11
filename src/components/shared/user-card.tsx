import { useAuthContext } from "@/contexts/auth";
import { UserCircleIcon } from "@phosphor-icons/react";

const UserCard = () => {
  const { name, role } = useAuthContext();
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
      <UserCircleIcon size={36} className="shrink-0 text-white/75" />
      <div className="min-w-0">
        <h2 className="truncate text-sm font-semibold leading-5">{name}</h2>
        <h3 className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-white/55">
          ROLE: {role}
        </h3>
      </div>
    </div>
  );
};

export default UserCard;
