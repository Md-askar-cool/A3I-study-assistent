// frontend/src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import ProgressBar from "../components/ProgressBar";

const TILES = [
  { to: "/course", label: "English Course", desc: "Adaptive lessons for your level", glyph: "Aa" },
  { to: "/translator", label: "Translator", desc: "Textbooks in your language", glyph: "文" },
  { to: "/friends", label: "Friends", desc: "See who's learning with you", glyph: "◐◑" },
  { to: "/groups", label: "Study Groups", desc: "Chat and learn together", glyph: "…" }
];

export default function Dashboard() {
  const user = useSelector((s) => s.user.user);
  const [stats, setStats] = useState({ totalItems: 0, completed: 0, xp: 0 });

  useEffect(() => {
    if (!user) return;
    axiosClient.get(`/progress/${user.id}`).then((res) => setStats(res.data.stats));
  }, [user]);

  const percent = stats.totalItems ? Math.round((stats.completed / stats.totalItems) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4 space-y-8">
      <div>
        <p className="eyebrow mb-2">Dashboard</p>
        <h2 className="text-3xl font-semibold">Welcome back, {user?.name}</h2>
      </div>

      <div className="card flex items-center gap-6">
        <div className="flex-1">
          <ProgressBar percent={percent} label="Overall progress" />
        </div>
        <div className="text-right border-l border-line pl-6">
          <p className="font-mono text-2xl text-marigold-500">{stats.xp}</p>
          <p className="text-xs text-ink/50 uppercase tracking-wide">XP earned</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {TILES.map((t) => (
          <Link key={t.to} to={t.to} className="card hover:border-indigo-400 hover:-translate-y-0.5 transition-all duration-150 text-center py-6">
            <p className="font-display text-2xl text-indigo-600 mb-2">{t.glyph}</p>
            <p className="font-medium text-sm">{t.label}</p>
            <p className="text-xs text-ink/50 mt-1">{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
