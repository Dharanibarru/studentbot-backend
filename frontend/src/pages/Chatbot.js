import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Chatbot({ user, chatId, onDeleteChat }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [activeChatId, setActiveChatId] = useState(chatId || null);

  const yearLabel = (y) => {
    if (y === 1) return "1st Year";
    if (y === 2) return "2nd Year";
    if (y === 3) return "3rd Year";
    if (y === 4) return "4th Year";
    return "";
  };

  useEffect(() => {
    if (chatId) {
      loadChat(chatId);
      setActiveChatId(chatId);
    }
  }, [chatId]);

  const loadChat = async (id) => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/chat/view/${id}`
      );
      setMessages(res.data.messages);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !activeChatId) return;

    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/chat/message`,
        {
          chatId: activeChatId,
          userId: user.id,
          message: input,
        }
      );
      const botMsg = { from: "bot", text: res.data.reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteChat = async () => {
    if (!activeChatId) return;
    if (!window.confirm("Are you sure you want to delete this chat?")) return;

    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/api/chat/delete/${activeChatId}`
      );
      alert("Chat deleted!");
      onDeleteChat(activeChatId);
    } catch (err) {
      console.error(err);
      alert("Error deleting chat");
    }
  };

  return (
    <div
      className="chat-window"
      style={{
        height: "85vh",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(90deg, #0b4a6f 0%, #197bbd 100%)",
          color: "#fff",
          padding: "16px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "1.3rem" }}>
            Hi {user.username} 👋
          </h2>
          <p style={{ margin: 0, fontSize: "0.95rem", opacity: 0.9 }}>
            {yearLabel(user.year)}
          </p>
        </div>

        {/* Delete Chat Button */}
        <button
          onClick={deleteChat}
          style={{
            background: "#ff4d4d",
            color: "#fff",
            border: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "0.9rem",
          }}
        >
          🗑 Delete Chat
        </button>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px",
          background: "linear-gradient(180deg, #f9fbff 0%, #eef3fa 100%)",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent:
                msg.from === "user" ? "flex-end" : "flex-start",
              margin: "10px 0",
            }}
          >
            <div
              style={{
                background: msg.from === "user" ? "#0b4a6f" : "#eaf2fb",
                color: msg.from === "user" ? "#fff" : "#000",
                padding: "12px 16px",
                borderRadius: "16px",
                maxWidth: "70%",
                lineHeight: "1.4",
                fontSize: "0.95rem",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={sendMessage}
        style={{
          padding: "14px",
          display: "flex",
          borderTop: "1px solid #ddd",
          background: "#f6f8fb",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "1rem",
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "10px",
            padding: "12px 24px",
            borderRadius: "8px",
            background: "#0b4a6f",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
