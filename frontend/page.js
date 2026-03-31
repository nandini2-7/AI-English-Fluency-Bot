"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!input) return;

    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Fluentro AI</h1>

      <div style={{ border: "1px solid black", height: 300, overflow: "auto", padding: 10 }}>
        {messages.map((msg, index) => (
          <div key={index}>
            <b>{msg.role === "user" ? "You" : "AI"}:</b> {msg.content}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}