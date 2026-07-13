// frontend/src/pages/EnglishCourse.jsx
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axiosClient from "../api/axiosClient";

export default function EnglishCourse() {
  const user = useSelector((s) => s.user.user);
  const [level, setLevel] = useState("BEGINNER");
  const [course, setCourse] = useState(null);
  const [topic, setTopic] = useState("");
  const [generated, setGenerated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosClient.get(`/course/${level}`)
      .then((res) => setCourse(res.data.course))
      .catch(() => setCourse(null));
  }, [level]);

  const generateLesson = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await axiosClient.post("/course/generate", {
        level,
        nativeLanguage: user?.nativeLanguage || "en",
        topic
      });
      setGenerated(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Lesson generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4 space-y-8">
      <div>
        <p className="eyebrow mb-2">Learn</p>
        <h2 className="text-3xl font-semibold">Adaptive English Course</h2>
      </div>

      <div className="flex gap-2">
        {["BEGINNER", "ELEMENTARY", "INTERMEDIATE"].map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`pill ${level === l ? "pill-active" : "bg-white"}`}
          >
            {l.charAt(0) + l.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {course ? (
        <div className="card">
          <h3 className="font-display text-xl mb-3">{course.title}</h3>
          <ul className="space-y-1.5 text-sm">
            {course.lessons?.map((l) => (
              <li key={l.id} className="flex items-center gap-2 text-ink/80">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                {l.title}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-ink/50">No pre-built course yet for this level — generate a lesson below.</p>
      )}

      <div className="card space-y-3">
        <h3 className="font-display text-xl">Generate a new lesson</h3>
        <input
          className="field"
          placeholder="Topic, e.g. Ordering food at a restaurant"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button onClick={generateLesson} disabled={loading} className="btn-accent">
          {loading ? "Generating..." : "Generate Lesson"}
        </button>
        {error && <p className="text-marigold-600 text-sm">{error}</p>}
        {generated && (
          <pre className="bg-indigo-50/50 border border-line p-3 rounded-md text-xs overflow-x-auto font-mono">
            {JSON.stringify(generated, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
