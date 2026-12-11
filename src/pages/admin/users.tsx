import { useCallback, useEffect, useState } from "react";
import { api } from "@/api/axios";
import type { User } from "@/types/user";
import Modal from "@/components/shared/modal";
import AddUserForm from "@/features/admin/add-user-form";
import DeleteConfirmationForm from "@/features/admin/delete-confirmation-form";

const isManagedUser = (user: User) =>
  user.role === "NURSE" || user.role === "DOCTOR";

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await api.get<User[]>("/api/users");
      setUsers(response.data.filter(isManagedUser));
    } catch (error) {
      console.error("Failed to fetch clinic users:", error);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleConfirmDelete = async () => {
    if (!selectedUser) return;
    try {
      await api.delete(`/api/users/${selectedUser.id}`);
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
      await fetchUsers();
    } catch (error) {
      console.error("Failed to delete clinic user:", error);
    }
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch) ||
      user.role.toLowerCase().includes(normalizedSearch),
  );

  return (
    <div className="-m-4 min-h-full bg-slate-50 p-4 text-slate-900 md:-m-6 md:p-8">
      <header className="mb-7 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Manage Users
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor, add, and remove clinic staffs.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-md font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          + Add User
        </button>
      </header>

      <Modal
        title="Add Clinic User"
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      >
        <AddUserForm
          onSuccess={() => fetchUsers()}
          onClose={() => setIsAddModalOpen(false)}
        />
      </Modal>

      <div className="mb-4">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search users by name"
          aria-label="Search users"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 sm:max-w-sm"
        />
      </div>

      {filteredUsers.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[54rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Access</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {user.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{user.email}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {user.role}
                    </span>
                  </td>
                  <td className="max-w-sm whitespace-normal px-5 py-3.5 text-slate-600">
                    {user.role === "DOCTOR"
                      ? "Manage patients, inventory, and protocols"
                      : "Register patients, inventory, and protocols"}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedUser(user);
                        setIsDeleteModalOpen(true);
                      }}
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
        <div className="w-full rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
          {users.length > 0
            ? "No nurses or doctors match your search."
            : "No nurse or doctor accounts found. Add a user to get started."}
        </div>
      )}

      <Modal
        title={`Remove ${selectedUser?.role.toLowerCase() ?? "user"} ${selectedUser?.name ?? ""}?`}
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      >
        <DeleteConfirmationForm
          itemName={selectedUser?.name ?? ""}
          itemRole={selectedUser?.role ?? "User"}
          onConfirm={handleConfirmDelete}
          onClose={() => setIsDeleteModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default Users;
