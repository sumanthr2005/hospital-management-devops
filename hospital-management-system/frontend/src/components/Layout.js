import { Outlet, NavLink } from 'react-router-dom';

export default function Layout() {
  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };
  return (
    <>
      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/patients">Patients</NavLink>
        <NavLink to="/doctors">Doctors</NavLink>
        <NavLink to="/appointments">Appointments</NavLink>
        <button onClick={logout} style={{ marginLeft: 'auto', padding: '0.25rem 0.5rem' }}>Logout</button>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
