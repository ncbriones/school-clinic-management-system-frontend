type Role = "NURSE" | "ADMIN" | "DOCTOR";

export type Nurse = {
  id: number;
  name: string;
  email: string;
  role: Exclude<Role, "ADMIN" | "DOCTOR">;
};

export type Admin = {
  id: number;
  name: string;
  email: string;
  role: Exclude<Role, "NURSE" | "DOCTOR">;
};

export type Doctor = {
  id: number;
  name: string;
  email: string;
  role: Exclude<Role, "NURSE" | "ADMIN">;
};

export type User = Nurse | Admin | Doctor;
