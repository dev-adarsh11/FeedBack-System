import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const initialForm = { name: "", email: "", password: "", department: "" };

const AuthPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (isRegister) {
        const user = await register(form);
        navigate(user.role === "admin" ? "/admin" : "/dashboard");
      } else {
        const user = await login({ email: form.email, password: form.password });
        navigate(user.role === "admin" ? "/admin" : "/dashboard");
      }
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Authentication failed.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-black/30">
        <h1 className="mb-2 text-2xl font-bold text-slate-100">
          {isRegister ? "Student Register" : "Login"}
        </h1>
        <p className="mb-6 text-sm text-slate-400">
          Use admin credentials for admin login.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <>
              <input
                className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                name="department"
                placeholder="Department"
                value={form.department}
                onChange={handleChange}
                required
              />
            </>
          )}
          <input
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-500">
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>
        <button
          onClick={() => setIsRegister((prev) => !prev)}
          className="mt-4 text-sm text-slate-400 transition hover:text-slate-200"
        >
          {isRegister ? "Already have an account? Login" : "New student? Register"}
        </button>
      </div>
    </div>
  );
};

export default AuthPage;
