import React, { useState } from 'react';
import { signup } from '../services/api';

export default function Signup({ onSuccess, onSwitch }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('compliance');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup({ name, email, password, role });
      alert('Signup success! Please login.');
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-20 p-6 border rounded shadow space-y-4">
      <input placeholder="Name" className="w-full p-2 border rounded" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" className="w-full p-2 border rounded" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" className="w-full p-2 border rounded" value={password} onChange={e => setPassword(e.target.value)} required />
      <select className="w-full p-2 border rounded" value={role} onChange={e => setRole(e.target.value)}>
        <option value="compliance">compliance</option>
        <option value="admin">admin</option>
        <option value="reviewer">reviewer</option>
      </select>
      <button type="submit" className="w-full py-2 bg-green-600 text-white rounded">{loading ? 'Loading...' : 'Signup'}</button>
      <p className="text-center mt-2">
        Already have an account?{' '}
        <button type="button" className="text-blue-600 underline" onClick={onSwitch}>Login</button>
      </p>
    </form>
  );
}
