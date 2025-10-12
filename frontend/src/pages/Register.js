import React, { useState } from 'react';
import axios from 'axios';

export default function Register({ onRegister, switchToLogin }) {
  const [username, setUsername] = useState('');
  const [gmail, setGmail] = useState('');
  const [password, setPassword] = useState('');
  const [year, setYear] = useState(1);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/register`,  {
        username,
        gmail,
        password,
        year,
      });
      if (res.data.userId) {
        alert('Registered successfully! Please login.');
        switchToLogin();
      } else {
        alert(res.data.error || 'Registration failed');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Server error');
    }
  };

  return (
    <div className="form">
      <h3 style={{ textAlign: 'center', color: '#0b4a6f' }}>Register</h3>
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

        <label>Gmail</label>
        <input
          type="email"
          value={gmail}
          onChange={(e) => setGmail(e.target.value)}
          placeholder="Enter Gmail"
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
            marginBottom: '10px',
          }}
        />

        <label>Year</label>
        <select
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            marginBottom: '16px',
          }}
        >
          <option value={1}>1st Year</option>
          <option value={2}>2nd Year</option>
          <option value={3}>3rd Year</option>
          <option value={4}>4th Year</option>
        </select>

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
            Register
          </button>

          <button
            type="button"
            onClick={switchToLogin}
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
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
}
