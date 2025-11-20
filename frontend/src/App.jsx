import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentsList from './pages/StudentsList';
import StudentForm from './pages/StudentForm';
import { fetchUser } from './auth';
import 'bootstrap/dist/css/bootstrap.min.css';

function ProtectedRoute({ children, user }) {
  if(!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App(){
  const [user, setUser] = useState(null);
  useEffect(()=>{
    fetchUser().then(r=>setUser(r.data)).catch(()=>setUser(null));
  },[]);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/" element={<ProtectedRoute user={user}><StudentsList user={user} /></ProtectedRoute>} />
        <Route path="/students/new" element={<ProtectedRoute user={user}><StudentForm /></ProtectedRoute>} />
        <Route path="/students/:id/edit" element={<ProtectedRoute user={user}><StudentForm /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}