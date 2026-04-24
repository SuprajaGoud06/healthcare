import React from 'react';

const PatientForm = ({ form, setForm, onSubmit, loading }) => {
  return (
    <div className="card">
      <h3>Register New Patient</h3>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Patient Name</label>
          <input 
            type="text" 
            value={form.name} 
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
            placeholder="Enter full name"
            required 
          />
        </div>
        <div className="form-group">
          <label>Age</label>
          <input 
            type="number" 
            value={form.age} 
            onChange={(e) => setForm({ ...form, age: e.target.value })} 
            placeholder="Years"
            required 
          />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Registering..." : "Save Patient"}
        </button>
      </form>
    </div>
  );
};

export default PatientForm;