import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function SeekerDashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    API.get('/applications/my-applications')
      .then((res) => setApplications(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>My Job Applications</h2>
      {applications.length === 0 ? (
        <p style={{ marginTop: '15px' }}>You haven't applied to any jobs yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>{app.job?.title || 'Job Removed'}</td>
                <td>{app.job?.company || '-'}</td>
                <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className="badge">{app.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
