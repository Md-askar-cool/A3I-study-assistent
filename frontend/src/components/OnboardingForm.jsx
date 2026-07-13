// frontend/src/components/OnboardingForm.jsx
const LANGUAGES = [
  { code: "ta", name: "Tamil" },
  { code: "hi", name: "Hindi" },
  { code: "te", name: "Telugu" },
  { code: "kn", name: "Kannada" },
  { code: "ml", name: "Malayalam" },
  { code: "mr", name: "Marathi" },
  { code: "bn", name: "Bengali" }
];

export default function OnboardingForm({ form, setForm }) {
  const update = (key, value) => setForm({ ...form, [key]: value });

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium mb-1 text-ink/70">Your native language</label>
        <select
          className="field"
          value={form.nativeLanguage}
          onChange={(e) => update("nativeLanguage", e.target.value)}
          required
        >
          <option value="">Select language</option>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>{l.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-ink/70">How well do you know English?</label>
        <div className="flex gap-2">
          {["YES", "A_LITTLE", "NO"].map((opt) => (
            <button
              type="button"
              key={opt}
              onClick={() => update("knowsEnglish", opt)}
              className={`pill ${form.knowsEnglish === opt ? "pill-active" : "bg-white"}`}
            >
              {opt === "A_LITTLE" ? "A little" : opt === "YES" ? "Yes" : "No"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-ink/70">Are you in school or college?</label>
        <div className="flex gap-2">
          {["SCHOOL", "COLLEGE"].map((opt) => (
            <button
              type="button"
              key={opt}
              onClick={() => update("educationType", opt)}
              className={`pill ${form.educationType === opt ? "pill-active" : "bg-white"}`}
            >
              {opt === "SCHOOL" ? "School" : "College"}
            </button>
          ))}
        </div>
      </div>

      {form.educationType === "SCHOOL" && (
        <div>
          <label className="block text-sm font-medium mb-1 text-ink/70">Standard (1-12)</label>
          <input
            type="number"
            min="1"
            max="12"
            className="field"
            value={form.standard}
            onChange={(e) => update("standard", e.target.value)}
          />
        </div>
      )}

      {form.educationType === "COLLEGE" && (
        <>
          <div>
            <label className="block text-sm font-medium mb-1 text-ink/70">College year (1-4)</label>
            <input
              type="number"
              min="1"
              max="4"
              className="field"
              value={form.collegeYear}
              onChange={(e) => update("collegeYear", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-ink/70">Department</label>
            <input
              type="text"
              placeholder="e.g. CSE, Mechanical"
              className="field"
              value={form.department}
              onChange={(e) => update("department", e.target.value)}
            />
          </div>
        </>
      )}
    </div>
  );
}
