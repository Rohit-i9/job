import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [resumeLink, setResumeLink] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    API.get(`/jobs/${id}`)
      .then((res) => setJob(res.data))
      .catch(() => setError('Job not found'));
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    try {
      await API.post(`/applications/${id}`, { resumeLink, coverLetter });
      setMsg('Application submitted successfully!');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not apply');
    }
  };

  if (!job) return <div className="container">Loading job details...</div>;

  return (
    <div className="container">
      <div className="card">
        <span className="badge">{job.jobType}</span>
        <h1 style={{ marginTop: '10px' }}>{job.title}</h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
          {job.company} • {job.location} • <strong>{job.salary}</strong>
        </p>
        <hr style={{ margin: '20px 0', borderColor: 'var(--border)' }} />
        <h3>Job Description</h3>
        <p style={{ whiteSpace: 'pre-line', margin: '10px 0 20px' }}>{job.description}</p>
        <h3>Requirements</h3>
        <p style={{ whiteSpace: 'pre-line', margin: '10px 0 20px' }}>{job.requirements}</p>

        {user?.role === 'seeker' && (
          <div style={{ marginTop: '30px', background: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
            <h3>Apply for this Position</h3>
            {msg && <div className="alert alert-success">{msg}</div>}
            {error && <div className="alert">{error}</div>}
            <form onSubmit={handleApply}>
              <div className="form-group">
                <label>Resume / Portfolio Link (Google Drive, LinkedIn, GitHub)</label>
                <input
                  type="url"
                  required
                  placeholder="https://drive.google.com/..."
                  value={resumeLink}
                  onChange={(e) => setResumeLink(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Short Cover Note</label>
                <textarea
                  rows="3"
                  placeholder="Why are you a good fit?"
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary">Submit Application</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
