import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Chatbot from './pages/Chatbot';
import AdminPanel from './pages/AdminPanel';
import axios from 'axios';

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  const [view, setView] = useState('login');
  const [chatHistory, setChatHistory] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  useEffect(() => {
    if (user) {
      setView('chat');
      fetchChats();
    }
  }, [user]);

  const fetchChats = async () => {
    if (!user) return;
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/chat/${user.id}`
      );
      setChatHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleNewChat = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/chat/new`,
        { userId: user.id }
      );
      setChatHistory((prev) => [res.data, ...prev]);
      setActiveChat(res.data._id);
      setView('chat');
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="center">
        {view === 'login' && (
          <Login
            onLogin={(u) => setUser(u)}
            switchToRegister={() => setView('register')}
          />
        )}
        {view === 'register' && (
          <Register
            onRegister={() => setView('login')}
            switchToLogin={() => setView('login')}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className="app"
      style={{ display: 'flex', height: '100vh', fontFamily: 'Inter, sans-serif' }}
    >
      {/* Sidebar */}
      <div
        className="sidebar"
        style={{
          width: '260px',
          background: 'linear-gradient(180deg, #0b4a6f 0%, #062d46 100%)',
          color: '#fff',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '2px 0 8px rgba(0,0,0,0.15)',
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Student Bot</h2>

        <button onClick={() => setView('chat')} style={btnStyle}>
          Chatbot
        </button>
        {user.role === 'admin' && (
          <button onClick={() => setView('admin')} style={btnStyle}>
            Admin Panel
          </button>
        )}
        <button
          onClick={() => {
            localStorage.removeItem('user');
            setUser(null);
            setView('login');
          }}
          style={btnStyle}
        >
          Logout
        </button>

        {/* History Section */}
        <div style={{ marginTop: '30px', flex: 1, overflowY: 'auto' }}>
          <h4
            style={{
              color: '#fff',
              borderBottom: '1px solid rgba(255,255,255,0.3)',
              paddingBottom: '6px',
            }}
          >
            Chat History
          </h4>
          <button
            onClick={handleNewChat}
            style={{
              width: '100%',
              marginTop: '10px',
              padding: '10px',
              borderRadius: '8px',
              background: '#1c74a6',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            + New Chat
          </button>

          <div style={{ marginTop: '15px' }}>
            {chatHistory.length === 0 ? (
              <p style={{ color: '#ccc', fontSize: '0.9rem' }}>No chats yet.</p>
            ) : (
              chatHistory.map((chat) => (
                <div
                  key={chat._id}
                  onClick={() => {
                    setActiveChat(chat._id);
                    setView('chat');
                  }}
                  style={{
                    padding: '8px 10px',
                    marginBottom: '6px',
                    borderRadius: '6px',
                    background:
                      activeChat === chat._id ? '#1c74a6' : 'rgba(255,255,255,0.1)',
                    cursor: 'pointer',
                    color: activeChat === chat._id ? '#fff' : '#e2e2e2',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {chat.title || 'Untitled Chat'}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="main" style={{ flex: 1, background: '#f5f8fc', padding: '20px' }}>
        {view === 'chat' && <Chatbot user={user} chatId={activeChat} />}
        {view === 'admin' && user.role === 'admin' && <AdminPanel />}
      </div>
    </div>
  );
}

const btnStyle = {
  width: '100%',
  marginBottom: '10px',
  padding: '10px',
  borderRadius: '8px',
  background: '#145c85',
  color: '#fff',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.95rem',
};
