import React, { useState } from 'react';
import { API_BASE } from '../utils/api';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    Password: '',
    Phone_Number: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include'
      });

      const result = await res.json();
      setMessage(result.message || result.error || 'Signup failed');
      if (result.message) navigate('/');
    } catch (err) {
      console.error("Signup Error:",err)
      setMessage('Server error');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="Name" placeholder="Name" onChange={handleChange} required />
        <input name="Email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="Password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="Phone_Number" type="number" placeholder="Phone Number" onChange={handleChange} required />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default RegisterForm;