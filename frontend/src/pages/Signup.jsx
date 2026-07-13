// frontend/src/pages/Signup.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { setUser } from "../store/userSlice";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axiosClient.post("/auth/signup", form);
      dispatch(setUser({ user: res.data.user, token: res.data.token }));
      navigate("/onboarding");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <p className="eyebrow mb-2">Get started</p>
      <h2 className="text-3xl font-semibold mb-8">Create your A3I account</h2>
      <form onSubmit={submit} className="card space-y-4">
        {error && <p className="text-marigold-600 text-sm">{error}</p>}
        <div>
          <label className="block text-sm font-medium mb-1 text-ink/70">Full name</label>
          <input
            type="text"
            className="field"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-ink/70">Email</label>
          <input
            type="email"
            className="field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-ink/70">Password</label>
          <input
            type="password"
            className="field"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>
        <button className="btn-primary w-full">Sign up</button>
        <p className="text-sm text-center text-ink/60">
          Already have an account? <Link to="/" className="text-indigo-600 font-medium">Log in</Link>
        </p>
      </form>
    </div>
  );
}
