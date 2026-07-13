// frontend/src/pages/Friends.jsx
import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [friendId, setFriendId] = useState("");
  const [message, setMessage] = useState("");

  const loadFriends = () => axiosClient.get("/friends").then((res) => setFriends(res.data.friends));

  useEffect(() => { loadFriends(); }, []);

  const addFriend = async () => {
    if (!friendId.trim()) return;
    try {
      await axiosClient.post("/friends/add", { friendId: Number(friendId) });
      setMessage("Friend request sent!");
      setFriendId("");
    } catch (err) {
      setMessage(err.response?.data?.error || "Could not send request");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 px-4 space-y-8">
      <div>
        <p className="eyebrow mb-2">Community</p>
        <h2 className="text-3xl font-semibold">Friends</h2>
      </div>

      <div className="card space-y-3">
        <h3 className="text-sm font-medium text-ink/70">Add a friend by user ID</h3>
        <div className="flex gap-2">
          <input
            className="field"
            placeholder="Friend's user ID"
            value={friendId}
            onChange={(e) => setFriendId(e.target.value)}
          />
          <button onClick={addFriend} className="btn-primary shrink-0">Add</button>
        </div>
        {message && <p className="text-sm text-teal-600">{message}</p>}
      </div>

      <div className="space-y-2">
        {friends.map((f) => (
          <div key={f.id} className="card flex justify-between items-center py-3">
            <span className="font-medium text-sm">{f.name}</span>
            <span className="font-mono text-xs text-marigold-500">{f.xp} XP</span>
          </div>
        ))}
        {friends.length === 0 && <p className="text-sm text-ink/50">No friends yet — add someone above!</p>}
      </div>
    </div>
  );
}
