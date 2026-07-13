// frontend/src/pages/Onboarding.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { updateUser } from "../store/userSlice";
import OnboardingForm from "../components/OnboardingForm";

export default function Onboarding() {
  const [form, setForm] = useState({
    nativeLanguage: "", knowsEnglish: "", educationType: "SCHOOL",
    standard: "", collegeYear: "", department: ""
  });
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axiosClient.post("/onboarding", form);
      dispatch(updateUser(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <p className="eyebrow mb-2">One last step</p>
      <h2 className="text-3xl font-semibold mb-8">Tell us about yourself</h2>
      <form onSubmit={submit} className="card space-y-5">
        {error && <p className="text-marigold-600 text-sm">{error}</p>}
        <OnboardingForm form={form} setForm={setForm} />
        <button className="btn-primary w-full">Continue</button>
      </form>
    </div>
  );
}
