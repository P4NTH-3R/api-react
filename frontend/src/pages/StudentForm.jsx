import React, {useState, useEffect} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

export default function StudentForm(){
  const [data,setData] = useState({first_name:'',last_name:'',email:'',course:'',year_level:''});
  const nav = useNavigate();
  const { id } = useParams();

  useEffect(()=>{ if(id) load(); },[id]);

  async function load(){
    const r = await api.get(`/api/students/${id}`);
    setData(r.data);
  }

  async function submit(e){
    e.preventDefault();
    try {
      if(id) await api.put(`/api/students/${id}`, data);
      else await api.post(`/api/students`, data);
      nav('/');
    } catch(err){
      alert(err.response?.data?.message || 'Error');
    }
  }

  return (
    <div className="container mt-4">
      <h4>{id ? 'Edit' : 'Add'} Student</h4>
      <form onSubmit={submit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>First name</label>
            <input className="form-control" value={data.first_name} onChange={e=>setData({...data, first_name:e.target.value})}/>
          </div>
          <div className="col-md-6 mb-3">
            <label>Last name</label>
            <input className="form-control" value={data.last_name} onChange={e=>setData({...data, last_name:e.target.value})}/>
          </div>
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input className="form-control" value={data.email} onChange={e=>setData({...data, email:e.target.value})}/>
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Course</label>
            <input className="form-control" value={data.course} onChange={e=>setData({...data, course:e.target.value})}/>
          </div>
          <div className="col-md-6 mb-3">
            <label>Year level</label>
            <input type="number" className="form-control" value={data.year_level} onChange={e=>setData({...data, year_level:e.target.value})}/>
          </div>
        </div>
        <button className="btn btn-primary">{id ? 'Update' : 'Save'}</button>
      </form>
    </div>
  );
}
