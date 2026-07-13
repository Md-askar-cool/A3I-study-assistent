// frontend/src/components/GroupChat.jsx
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useSelector } from "react-redux";
import axiosClient from "../api/axiosClient";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export default function GroupChat({ groupId }) {
  const user = useSelector((s) => s.user.user);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    axiosClient.get(`/groups/${groupId}/messages`).then((res) => setMessages(res.data.messages));

    const socket = io(SOCKET_URL);
    socketRef.current = socket;
    socket.emit("joinGroup", groupId);

    socket.on("newMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.emit("leaveGroup", groupId);
      socket.disconnect();
    };
  }, [groupId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    socketRef.current.emit("sendMessage", { groupId, userId: user.id, content: text });
    setText("");
  };

  return (
    <div className="card p-0 overflow-hidden flex flex-col h-96">
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {messages.map((m) => (
          <div key={m.id} className="text-sm">
            <span className="font-medium text-indigo-600">{m.user?.name || "Someone"}: </span>
            <span className="text-ink/80">{m.content}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex border-t border-line">
        <input
          className="flex-1 p-3 outline-none bg-transparent text-sm placeholder:text-ink/40"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button onClick={send} className="px-5 bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">
          Send
        </button>
      </div>
    </div>
  );
}
