// frontend/src/pages/Translator.jsx
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axiosClient from "../api/axiosClient";
import BookReader from "../components/BookReader";

export default function Translator() {
  const user = useSelector((s) => s.user.user);
  const [books, setBooks] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!user) return;
    const params = user.educationType === "COLLEGE"
      ? { year: user.collegeYear, department: user.department }
      : { standard: user.standard };
    axiosClient.get("/books", { params }).then((res) => setBooks(res.data.books));
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto mt-12 px-4 space-y-8">
      <div>
        <p className="eyebrow mb-2">Library</p>
        <h2 className="text-3xl font-semibold">Book Library & Translator</h2>
      </div>

      {!selected ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {books.map((b) => (
            <button key={b.id} onClick={() => setSelected(b)} className="card text-left hover:border-indigo-400 transition-colors">
              <p className="font-medium text-sm">{b.title}</p>
              <p className="text-xs text-ink/50 mt-1">{b.subject}</p>
            </button>
          ))}
          {books.length === 0 && <p className="text-sm text-ink/50 col-span-full">No books found for your profile yet.</p>}
        </div>
      ) : (
        <div>
          <button onClick={() => setSelected(null)} className="text-sm text-indigo-600 font-medium mb-4">← Back to library</button>
          <BookReader book={selected} userLanguage={user?.nativeLanguage} />
        </div>
      )}
    </div>
  );
}
