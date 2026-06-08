import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [page, setPage] = useState(token ? 'dashboard' : 'login');

  const handleLogin = (t) => {
    localStorage.setItem('token', t);
    setToken(t);
    setPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setPage('login');
  };

  return (
    <div>
      {page === 'login' && (
        <Login onLogin={handleLogin} onSwitch={() => setPage('register')} />
      )}
      {page === 'register' && (
        <Register onSwitch={() => setPage('login')} />
      )}
      {page === 'dashboard' && (
        <Dashboard token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;