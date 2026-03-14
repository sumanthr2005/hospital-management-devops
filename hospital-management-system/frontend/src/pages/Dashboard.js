import { useState, useEffect } from 'react';
import { patients, doctors, appointments } from '../api/client';

export default function Dashboard() {
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([patients.list(), doctors.list(), appointments.list()])
      .then(([p, d, a]) => setStats({
        patients: p.data.length,
        doctors: d.data.length,
        appointments: a.data.length
      }))
      .catch(() => setStats({ patients: 0, doctors: 0, appointments: 0 }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  return (
    <>
      <h1>Dashboard</h1>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1 1 200px' }}>
          <h2>Patients</h2>
          <p style={{ fontSize: '2rem' }}>{stats.patients}</p>
        </div>
        <div className="card" style={{ flex: '1 1 200px' }}>
          <h2>Doctors</h2>
          <p style={{ fontSize: '2rem' }}>{stats.doctors}</p>
        </div>
        <div className="card" style={{ flex: '1 1 200px' }}>
          <h2>Appointments</h2>
          <p style={{ fontSize: '2rem' }}>{stats.appointments}</p>
        </div>
      </div>
    </>
  );
}
