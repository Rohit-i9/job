import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJobTitle, setSelectedJobTitle] = useState('');

  const loadEmployerJobs = async () => {
    const { data } = await API.get('/jobs/employer/my-jobs');
    setJobs(data);
  };

  useEffect(() => {
    loadEmployerJobs();
  }, []);

  const viewApplicants = async (jobId, title) => {
    setSelectedJobTitle(title);
    const { data } = await API.get(`/applications/job/${jobId}`);
    setApplicants(data);
  };

  const updateStatus = async (appId, status) => {
    await API.patch(`/applications/${appId}/status`, { status });
    setApplicants(applicants.map((a) => (a._id === appId ? { ...a, status } : a)));
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm('Delete this job posting?')) return;
    await API.delete(`/jobs/${jobId}`);
    loadEmployerJobs();
    setApplicants([]);
  };

  return (
    <div className="container">
      <h2>Employer Dashboard — My Posted Jobs</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Location</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job._id}>
              <td>{job.title}</td>
              <td>{job.location}</td>
              <td>{job.jobType}</td>
              <td style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" onClick={() => viewApplicants(job._id, job.title)}>
                  View Applicants
                </button>
                <button className="btn btn-danger" onClick={() => deleteJob(job._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedJobTitle && (
        <div style={{ marginTop: '30px' }}>
          <h3>Applicants for: {selectedJobTitle}</h3>
          {applicants.length === 0 ? (
            <p>No applicants yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Candidate Name</th>
                  <th>Email</th>
                  <th>Resume</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((app) => (
                  <tr key={app._id}>
                    <td>{app.applicant?.name}</td>
                    <td>{app.applicant?.email}</td>
                    <td>
                      <a href={app.resumeLink} target="_blank" rel="noreferrer">
                        Open Resume
                      </a>
                    </td>
                    <td><span className="badge">{app.status}</span></td>
                    <td>
                      <select
                        value={app.status}
                        onChange={(e) => updateStatus(app._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
