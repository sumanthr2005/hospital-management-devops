import { useState, useEffect } from 'react';
import { doctors as api } from '../api/client';

export default function Doctors() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: '', specialization: '', experience: '', availability: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.list().then((r) => setList(r.data)).catch(() => setList([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { ...form, experience: Number(form.experience) };
    try {
      if (editingId) {
        await api.update(editingId, payload);
        setEditingId(null);
      } else await api.create(payload);
      setForm({ name: '', specialization: '', experience: '', availability: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    try {
      await api.delete(id);
      load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <>
      <h1>Doctors</h1>
      <div className="card">
        <h2>{editingId ? 'Edit Doctor' : 'Add Doctor'}</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} required />
          <input type="number" placeholder="Experience (years)" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} required />
          <input placeholder="Availability" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} required />
          {error && <p className="error">{error}</p>}
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', specialization: '', experience: '', availability: '' }); }}>Cancel</button>}
        </form>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>Name</th><th>Specialization</th><th>Experience</th><th>Availability</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {list.map((d) => (
              <tr key={d._id}>
                <td>{d.name}</td><td>{d.specialization}</td><td>{d.experience}</td><td>{d.availability}</td>
                <td>
                  <button onClick={() => { setForm({ name: d.name, specialization: d.specialization, experience: d.experience, availability: d.availability }); setEditingId(d._id); }}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(d._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
