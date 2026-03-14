import { useState, useEffect } from 'react';
import { patients as api } from '../api/client';

export default function Patients() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', gender: '', contact: '', medicalHistory: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.list().then((r) => setList(r.data)).catch(() => setList([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { ...form, age: Number(form.age) };
    try {
      if (editingId) {
        await api.update(editingId, payload);
        setEditingId(null);
      } else await api.create(payload);
      setForm({ name: '', age: '', gender: '', contact: '', medicalHistory: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    try {
      await api.delete(id);
      load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <>
      <h1>Patients</h1>
      <div className="card">
        <h2>{editingId ? 'Edit Patient' : 'Add Patient'}</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} required>
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input placeholder="Contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} required />
          <input placeholder="Medical History" value={form.medicalHistory} onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })} />
          {error && <p className="error">{error}</p>}
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', age: '', gender: '', contact: '', medicalHistory: '' }); }}>Cancel</button>}
        </form>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Name</th><th>Age</th><th>Gender</th><th>Contact</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td><td>{p.age}</td><td>{p.gender}</td><td>{p.contact}</td>
                <td>
                  <button onClick={() => { setForm({ name: p.name, age: p.age, gender: p.gender, contact: p.contact, medicalHistory: p.medicalHistory || '' }); setEditingId(p._id); }}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
