import { useState, useEffect } from 'react';
import { appointments as api, patients, doctors } from '../api/client';

export default function Appointments() {
  const [list, setList] = useState([]);
  const [patientList, setPatientList] = useState([]);
  const [doctorList, setDoctorList] = useState([]);
  const [form, setForm] = useState({ patientId: '', doctorId: '', date: '', time: '', status: 'scheduled' });
  const [error, setError] = useState('');

  const load = () => api.list().then((r) => setList(r.data)).catch(() => setList([]));
  useEffect(() => {
    load();
    patients.list().then((r) => setPatientList(r.data)).catch(() => setPatientList([]));
    doctors.list().then((r) => setDoctorList(r.data)).catch(() => setDoctorList([]));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.create(form);
      setForm({ patientId: '', doctorId: '', date: '', time: '', status: 'scheduled' });
      load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    try {
      await api.delete(id);
      load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const getPatientName = (id) => patientList.find((p) => p._id === id)?.name || id;
  const getDoctorName = (id) => doctorList.find((d) => d._id === id)?.name || id;

  return (
    <>
      <h1>Appointments</h1>
      <div className="card">
        <h2>New Appointment</h2>
        <form onSubmit={handleSubmit}>
          <select value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })} required>
            <option value="">Select Patient</option>
            {patientList.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
          <select value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} required>
            <option value="">Select Doctor</option>
            {doctorList.map((d) => <option key={d._id} value={d._id}>{d.name} - {d.specialization}</option>)}
          </select>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required />
          {error && <p className="error">{error}</p>}
          <button type="submit">Create Appointment</button>
        </form>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a._id}>
                <td>{getPatientName(a.patientId)}</td>
                <td>{getDoctorName(a.doctorId)}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.status}</td>
                <td><button className="danger" onClick={() => handleDelete(a._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
