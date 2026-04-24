import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPatientById, getLogsByPatient, addHealthLog } from '../services/api';
import HealthCharts from '../components/HealthCharts';

const PatientDetails = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [logs, setLogs] = useState([]);
  const [logForm, setLogForm] = useState({ bloodPressure: '', sugarLevel: '', heartRate: '' });

  const fetchData = async () => {
    try {
      const p = await getPatientById(id);
      const l = await getLogsByPatient(id);
      setPatient(p.data);
      setLogs(l.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    try {
      await addHealthLog({ 
        patientId: parseInt(id), 
        bloodPressure: logForm.bloodPressure,
        sugarLevel: parseInt(logForm.sugarLevel), 
        heartRate: parseInt(logForm.heartRate) 
      });
      setLogForm({ bloodPressure: '', sugarLevel: '', heartRate: '' });
      fetchData(); 
    } catch (err) { alert("Error saving log"); }
  };

  if (!patient) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>Patient: {patient.name}</h1>
      <div className="grid">
        <div className="card">
          <h3>Add Vitals</h3>
          <form onSubmit={handleLogSubmit}>
            <div className="form-group"><input placeholder="BP (e.g. 120/80)" value={logForm.bloodPressure} onChange={e => setLogForm({...logForm, bloodPressure: e.target.value})} required /></div>
            <div className="form-group"><input type="number" placeholder="Sugar Level" value={logForm.sugarLevel} onChange={e => setLogForm({...logForm, sugarLevel: e.target.value})} required /></div>
            <div className="form-group"><input type="number" placeholder="Heart Rate" value={logForm.heartRate} onChange={e => setLogForm({...logForm, heartRate: e.target.value})} required /></div>
            <button className="btn">Add Record</button>
          </form>

          <h3 style={{marginTop: '20px'}}>History</h3>
          <div style={{maxHeight: '200px', overflowY: 'auto'}}>
            {logs.map((log, i) => (
              <div key={i} style={{padding: '5px', borderBottom: '1px solid #eee', fontSize: '0.8rem'}}>
                {log.date}: BP {log.bloodPressure} | Sugar {log.sugarLevel} | Heart {log.heartRate}
              </div>
            ))}
          </div>
        </div>

        <HealthCharts logs={logs} />
      </div>
    </div>
  );
};

export default PatientDetails;