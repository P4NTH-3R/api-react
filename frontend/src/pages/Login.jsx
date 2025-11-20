import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCsrfCookie, login } from '../auth';
import api from '../api';
import { FaSignInAlt } from 'react-icons/fa';

export default function Login({ setUser }) {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    await getCsrfCookie(); // important
    try {
      const res = await login({email,password});
      setUser(res.data);
      nav('/');
    } catch(err){
      alert(err.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="container mt-5">
      <h3><FaSignInAlt /> Login</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Email</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}