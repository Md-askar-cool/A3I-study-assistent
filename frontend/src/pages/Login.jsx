// frontend/src/pages/Login.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { setUser } from "../store/userSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axiosClient.post("/auth/login", { email, password });
      dispatch(setUser({ user: res.data.user, token: res.data.token }));
      navigate(res.data.needsOnboarding ? "/onboarding" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <p className="eyebrow mb-2">Welcome back</p>
      <h2 className="text-3xl font-semibold mb-8">Log in to A3I</h2>
      <form onSubmit={submit} className="card space-y-4">
        {error && <p className="text-marigold-600 text-sm">{error}</p>}
        <div>
          <label className="block text-sm font-medium mb-1 text-ink/70">Email</label>
          <input
            type="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-ink/70">Password</label>
          <input
            type="password"
            className="field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button className="btn-primary w-full">Log in</button>
        <p className="text-sm text-center text-ink/60">
          No account? <Link to="/signup" className="text-indigo-600 font-medium">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
