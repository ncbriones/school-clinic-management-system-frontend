import React, { useState } from "react";
import { api } from "@/api/axios";

type AddPatientFormProps = {
  onClose: () => void;
  onSuccess: () => void;
};

export default function AddPatientForm({
  onClose,
  onSuccess,
}: AddPatientFormProps) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const latestAllowedDateOfBirth = [
    yesterday.getFullYear(),
    String(yesterday.getMonth() + 1).padStart(2, "0"),
    String(yesterday.getDate()).padStart(2, "0"),
  ].join("-");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [dateOfBirth, setDateOfBirth] = useState<string>("");
  const [patientContactNumber, setPatientContactNumber] = useState<string>("");
  const [emergencyContactNumber, setEmergencyContactNumber] =
    useState<string>("");
  const [gender, setGender] = useState<string>("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !firstName ||
      !lastName ||
      !dateOfBirth ||
      !patientContactNumber ||
      !emergencyContactNumber ||
      !gender
    ) {
      return;
    }

    try {
      await api.post("/api/patients", {
        firstName,
        lastName,
        dateOfBirth,
        patientContactNumber,
        emergencyContactNumber,
        gender: gender.toLowerCase(),
      });
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-inter text-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm tracking-wider font-semibold mb-1.5">
            First Name
          </label>
          <input
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="John"
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm tracking-wider font-semibold mb-1.5">
            Last Name
          </label>
          <input
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Doe"
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm tracking-wider font-semibold mb-1.5">
            Date of Birth
          </label>
          <input
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            max={latestAllowedDateOfBirth}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm tracking-wider font-semibold mb-1.5">
            Patient Contact Number
          </label>
          <input
            type="tel"
            required
            value={patientContactNumber}
            onChange={(e) => setPatientContactNumber(e.target.value)}
            placeholder="e.g., +63 912 345 6789"
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm tracking-wider font-semibold mb-1.5">
          Emergency Contact Number
        </label>
        <input
          type="tel"
          required
          value={emergencyContactNumber}
          onChange={(e) => setEmergencyContactNumber(e.target.value)}
          placeholder="e.g., +63 917 123 4567"
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm tracking-wider font-semibold mb-1.5">
          Gender
        </label>
        <select
          required
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        >
          <option value="">Choose Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <div className="flex justify-end gap-2 pt-3 ">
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
          Add Patient
        </button>
      </div>
    </form>
  );
}
