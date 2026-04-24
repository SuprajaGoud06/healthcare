import React, { useEffect, useState } from 'react';
import { getPatients, addPatient } from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', gender: 'Male' });

  useEffect(() => { loadPatients(); }, []);

  const loadPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
    } catch (err) { console.error("Backend Error:", err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addPatient({ ...form, age: parseInt(form.age) });
      setForm({ name: '', age: '', gender: 'Male' });
      loadPatients();
    } catch (err) { alert("Check if Backend is running!"); }
  };

  return (
    <div className="container">
      <div className="grid">
        <div className="card">
          <h2>Register Patient</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input type="number" value={form.age} onChange={e => setForm({...form, age: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <button className="btn">Save Patient</button>
          </form>
        </div>

        <div className="card">
          <h2>All Patients</h2>
          <div style={{maxHeight: '400px', overflowY: 'auto'}}>
            {patients.map(p => (
              <div key={p.id} className="patient-item">
                <div>
                  <strong>{p.name}</strong>
                  <p style={{margin: 0, fontSize: '0.8rem'}}>{p.age} yrs | {p.gender}</p>
                </div>
                <Link to={`/patient/${p.id}`} className="patient-link">Details →</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;