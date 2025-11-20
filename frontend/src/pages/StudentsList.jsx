import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';

export default function StudentsList(){
  const [students,setStudents]=useState([]);
  useEffect(()=>{ load(); },[]);
  async function load(){
    const res = await api.get('/api/students');
    setStudents(res.data);
  }
  async function remove(id){
    if(!confirm('Delete?')) return;
    await api.delete(`/api/students/${id}`);
    load();
  }
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Students</h3>
        <Link className="btn btn-success" to="/students/new"><FaPlus/> Add</Link>
      </div>
      <table className="table mt-3">
        <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Course</th><th>Year</th><th>Actions</th></tr></thead>
        <tbody>
          {students.map((s,i)=>(
            <tr key={s.id}>
              <td>{i+1}</td>
              <td>{s.first_name} {s.last_name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>{s.year_level}</td>
              <td>
                <Link className="btn btn-sm btn-primary me-2" to={`/students/${s.id}/edit`}><FaEdit/></Link>
                <button className="btn btn-sm btn-danger" onClick={()=>remove(s.id)}><FaTrash/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
