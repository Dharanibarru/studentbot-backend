import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ onLogin, switchToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        { username, password } // ✅ send login credentials here
      );

      if (res.data.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
        onLogin(res.data.user);
      } else {
        alert(res.data.error || 'Login failed');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Server error');
    }
  };

  return (
    <div className="form">
      <h3 style={{ textAlign: 'center', color: '#0b4a6f' }}>Login</h3>
      <form onSubmit={submit}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            marginBottom: '10px',
          }}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            marginBottom: '16px',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '6px',
              background: '#0b4a6f',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Login
          </button>

          <button
            type="button"
            onClick={switchToRegister}
            style={{
              flex: 1,
              marginLeft: '10px',
              padding: '10px',
              borderRadius: '6px',
              background: '#e1ecf4',
              color: '#0b4a6f',
              border: '1px solid #bcd2e3',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
}
