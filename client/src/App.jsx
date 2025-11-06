
import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [step, setStep] = useState('signup'); // can be signup | login | dashboard
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setStep('dashboard');
    } else {
      setStep('signup');
    }
  }, []);

  const handleSignupSuccess = () => {
    setStep('login');
  };

  const handleLoginSuccess = (jwtToken, userData) => {
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(jwtToken);
    setUser(userData);
    setStep('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setStep('login');
  };

  if (step === 'signup') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Signup onSuccess={handleSignupSuccess} onSwitch={() => setStep('login')} />
      </div>
    );
  }

  if (step === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Login onLogin={handleLoginSuccess} onSwitch={() => setStep('signup')} />
      </div>
    );
  }

  if (step === 'dashboard') {
    return <Dashboard token={token} user={user} onLogout={handleLogout} />;
  }

  return null;
}
