import { api } from "@/api/axios";
import { useAuthContext } from "@/contexts/auth";
import { isAxiosError } from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "@/../public/pateros-doctors-clinic.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setAuthSession } = useAuthContext();

  const navigate = useNavigate();

  const handleLoginSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await api.post("/api/auth/login", { email, password });

      const data = response.data;

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);

      setAuthSession({
        token: data.token,
        role: data.role,
        name: data.name,
      });

      if (data.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (data.role === "NURSE") {
        navigate("/nurse/dashboard");
      } else if (data.role === "DOCTOR") {
        navigate("/doctor/dashboard");
      } else {
        navigate("/login");
      }
    } catch (error) {
      if (isAxiosError(error)) {
        console.error("Backend Error Data:", error.response?.data);
        console.error("Backend Status Code:", error.response?.status);
      }
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary p-4 font-inter">
      <form
        onSubmit={handleLoginSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8"
      >
        <div className="mb-7 flex flex-col items-center gap-3 text-center">
          <img
            src={Logo}
            className="h-14 w-14 rounded-xl border border-slate-100 bg-white p-1 object-contain"
            alt="Pateros Doctors Clinic logo"
          />
          <h2 className="text-2xl font-semibold tracking-tight">
            Clinic Management System
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold mt-4 transition-colors"
          >
            Log In
          </button>
        </div>
        <div className="mt-6 rounded-lg bg-slate-50 p-3 text-center text-xs text-slate-500">
          <p>Admin email: admin@gmail.com</p>
          <p>Admin password: admin123</p>
        </div>
      </form>
    </div>
  );
};

export default Login;
