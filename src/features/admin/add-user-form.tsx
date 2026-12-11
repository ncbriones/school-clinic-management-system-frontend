import { api } from "@/api/axios";
import React, { useState } from "react";

type AddUserFormProps = {
  onSuccess: () => void;
  onClose: () => void;
};

const AddUserForm = ({ onSuccess, onClose }: AddUserFormProps) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [role, setRole] = useState<"NURSE" | "DOCTOR">("NURSE");

  const handleFormSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const payload = {
      name,
      email,
      password,
      role,
    };

    try {
      await api.post("/api/users", payload);

      onSuccess();

      setName("");
      setEmail("");
      setPassword("");
      setRole("NURSE");
      onClose();
    } catch (error) {
      console.error(`Failed to register ${role.toLowerCase()}:`, error);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <div>
        <label htmlFor="user-role" className="mb-1.5 block text-sm font-bold">
          Role
        </label>
        <select
          id="user-role"
          value={role}
          onChange={(e) => setRole(e.target.value as "NURSE" | "DOCTOR")}
          className="w-full rounded-lg border border-slate-200 p-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
        >
          <option value="NURSE" className="bg-primary">
            Nurse
          </option>
          <option value="DOCTOR" className="bg-primary">
            Doctor
          </option>
        </select>
      </div>
      <div>
        <label htmlFor="user-name" className="mb-1.5 block text-sm font-bold">
          Name
        </label>
        <input
          id="user-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={`Enter user name`}
          className="w-full rounded-lg border border-slate-200 p-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
        />
      </div>

      <div>
        <label htmlFor="user-email" className="mb-1.5 block text-sm font-bold">
          Email Address
        </label>
        <input
          id="user-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@gmail.com"
          className="w-full rounded-lg border border-slate-200 p-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
        />
      </div>

      <div>
        <label
          htmlFor="user-password"
          className="mb-1.5 block text-sm font-bold"
        >
          Password
        </label>
        <input
          id="user-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-lg border border-slate-200 p-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4 mt-6">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Add {role === "NURSE" ? "Nurse" : "Doctor"}
        </button>
      </div>
    </form>
  );
};

export default AddUserForm;
