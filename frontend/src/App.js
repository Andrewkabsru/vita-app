import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'https://vita-backend.onrender.com';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  const login = async () => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, { email, password });
      if (res.data.success) {
        setUser(res.data.user);
      } else {
        setError(res.data.error);
      }
    } catch (err) {
      setError('Login failed');
    }
  };

  const register = async () => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/register`, {
        name: 'Admin',
        email,
        password,
        phone: '+260977123456',
        role: 'admin'
      });
      if (res.data.success) {
        alert('Registered! Now login.');
      } else {
        alert(res.data.error);
      }
    } catch (err) {
      alert('Registration failed');
    }
  };

  if (user) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', fontFamily: 'Arial' }}>
        <h1>🏦 Vita Microfinance</h1>
        <p style={{ color: 'green', fontSize: '20px' }}>✅ Login Successful!</p>
        <p>Welcome, {user.name}</p>
        <p>Role: {user.role}</p>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '10px',
        width: '90%',
        maxWidth: '400px'
      }}>
        <h1 style={{ textAlign: 'center' }}>🏦 Vita Microfinance</h1>
        <p style={{ textAlign: 'center', color: '#666' }}>Loan Management System</p>
        
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' }}
        />
        
        <button onClick={login} style={{
          width: '100%',
          padding: '12px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          marginTop: '10px'
        }}>
          Login
        </button>
        
        <button onClick={register} style={{
          width: '100%',
          padding: '12px',
          background: 'transparent',
          color: '#667eea',
          border: '1px solid #667eea',
          borderRadius: '5px',
          fontSize: '16px',
          marginTop: '10px'
        }}>
          Register Admin
        </button>
      </div>
    </div>
  );
}

export default App;
