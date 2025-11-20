import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCsrfCookie, register } from '../auth';
import { FaUserPlus } from 'react-icons/fa';

export default function Register({ setUser }) {
  const [name, setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [password_confirmation,setPasswordConfirmation] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      await getCsrfCookie();
      const res = await register({
        name,
        email,
        password,
        password_confirmation
      });
      setUser(res.data);
      nav('/');
    }catch(err){
      alert(err.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <div className="container mt-5">
      <h3><FaUserPlus /> Register</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Name</label>
          <input className="form-control" value={name} onChange={e=>setName(e.target.value)} required/>
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} required/>
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required/>
        </div>

        <div className="mb-3">
          <label>Confirm Password</label>
          <input type="password" className="form-control" value={password_confirmation} onChange={e=>setPasswordConfirmation(e.target.value)} required/>
        </div>

        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
