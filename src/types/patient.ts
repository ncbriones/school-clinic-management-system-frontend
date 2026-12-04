import type { Consultation } from "./consultation";

export type Patient = {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  patientContactNumber: string;
  emergencyContactNumber: string;
  gender: string;
  consultations: Consultation[];
};

export type CreatePatientResponse = Omit<Patient, "consultations">;
