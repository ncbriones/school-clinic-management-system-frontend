import type { Consultation } from "./consultation";

export type Patient = {
  id: number;
  firstName: string;
  lastName: string;
  contactNumber: string;
  gender: string;
  consultations: Consultation[];
};

export type CreatePatientResponse = Omit<Patient, "consultations">;
