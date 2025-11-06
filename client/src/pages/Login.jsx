
import React, { useState } from 'react';
import { login } from '../services/api';

export default function Login({ onLogin, onSwitch }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login({ email, password });
      onLogin(res.data.token, res.data.user);
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-20 p-6 border rounded shadow space-y-4">
      <input placeholder="Email" className="w-full p-2 border rounded" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" className="w-full p-2 border rounded" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded">{loading ? 'Loading...' : 'Login'}</button>
      <p className="text-center mt-2">
        Don't have an account?{' '}
        <button type="button" className="text-blue-600 underline" onClick={onSwitch}>Register</button>
      </p>
    </form>
  );
}
