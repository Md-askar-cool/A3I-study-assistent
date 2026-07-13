// frontend/src/components/BookReader.jsx
import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function BookReader({ book, userLanguage }) {
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const translate = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axiosClient.post("/translate", {
        bookId: book.id,
        targetLanguage: userLanguage
      });
      setTranslated(res.data.content);
    } catch (err) {
      setError(err.response?.data?.error || "Translation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="card">
        <p className="eyebrow mb-2">Original</p>
        <h3 className="font-display text-lg mb-3">{book.title}</h3>
        <p className="whitespace-pre-wrap text-sm text-ink/80">{book.rawText || "No preview text available."}</p>
      </div>
      <div className="card">
        <p className="eyebrow mb-2">Translated</p>
        {!translated && (
          <button onClick={translate} disabled={loading} className="btn-accent">
            {loading ? "Translating..." : "Translate"}
          </button>
        )}
        {error && <p className="text-marigold-600 text-sm mt-2">{error}</p>}
        <p className="whitespace-pre-wrap text-sm mt-2 text-ink/80">{translated}</p>
      </div>
    </div>
  );
}
