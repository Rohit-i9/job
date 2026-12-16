import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);

  const fetchData = async () => {
    const [uRes, jRes] = await Promise.all([
      API.get('/admin/users'),
      API.get('/jobs'),
    ]);
    setUsers(uRes.data);
    setJobs(jRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm('Remove this user?')) return;
    await API.delete(`/admin/users/${id}`);
    fetchData();
  };

  const deleteJob = async (id) => {
    if (!window.confirm('Remove this job?')) return;
    await API.delete(`/jobs/${id}`);
    fetchData();
  };

  return (
    <div className="container">
      <h2>Admin Control Panel</h2>
      <div className="grid">
        <div className="card">
          <h3>Total Registered Users</h3>
          <h1>{users.length}</h1>
        </div>
        <div className="card">
          <h3>Total Active Jobs</h3>
          <h1>{jobs.length}</h1>
        </div>
      </div>

      <h3 style={{ marginTop: '30px' }}>Manage Users</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td><span className="badge">{u.role}</span></td>
              <td>
                {u.role !== 'admin' && (
                  <button className="btn btn-danger" onClick={() => deleteUser(u._id)}>
                    Delete User
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: '30px' }}>Manage All Jobs</h3>
      <table>
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Company</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((j) => (
            <tr key={j._id}>
              <td>{j.title}</td>
              <td>{j.company}</td>
              <td>
                <button className="btn btn-danger" onClick={() => deleteJob(j._id)}>
                  Delete Job
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
