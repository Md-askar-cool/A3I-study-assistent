// frontend/src/pages/StudyGroups.jsx
import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import GroupChat from "../components/GroupChat";

export default function StudyGroups() {
  const [groups, setGroups] = useState([]);
  const [active, setActive] = useState(null);
  const [form, setForm] = useState({ name: "", subject: "" });

  const loadGroups = () => axiosClient.get("/groups").then((res) => setGroups(res.data.groups));

  useEffect(() => { loadGroups(); }, []);

  const createGroup = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.subject.trim()) return;
    await axiosClient.post("/groups/create", form);
    setForm({ name: "", subject: "" });
    loadGroups();
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4 space-y-8">
      <div>
        <p className="eyebrow mb-2">Together</p>
        <h2 className="text-3xl font-semibold">Study Groups</h2>
      </div>

      <form onSubmit={createGroup} className="card flex gap-2">
        <input
          className="field"
          placeholder="Group name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="field"
          placeholder="Subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        />
        <button className="btn-primary shrink-0">Create</button>
      </form>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActive(g)}
              className={`card w-full text-left hover:border-indigo-400 transition-colors py-3 ${active?.id === g.id ? "border-indigo-400" : ""}`}
            >
              <p className="font-medium text-sm">{g.name}</p>
              <p className="text-xs text-ink/50 mt-0.5">{g.subject} · {g.members?.length || 0} members</p>
            </button>
          ))}
          {groups.length === 0 && <p className="text-sm text-ink/50">No groups yet — create one!</p>}
        </div>

        <div>
          {active ? <GroupChat groupId={active.id} /> : (
            <p className="text-sm text-ink/50">Select a group to open its chat.</p>
          )}
        </div>
      </div>
    </div>
  );
}
