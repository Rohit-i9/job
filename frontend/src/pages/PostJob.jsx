import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function PostJob() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'Full-Time',
    salary: '',
    description: '',
    requirements: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/jobs', formData);
      navigate('/employer-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job');
    }
  };

  return (
    <div className="form-box" style={{ maxWidth: '600px' }}>
      <h2>Post a New Job</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Job Title</label>
          <input required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Company Name</label>
          <input required value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Job Type</label>
          <select value={formData.jobType} onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
        <div className="form-group">
          <label>Salary Package</label>
          <input placeholder="e.g., ₹6 LPA or $70,000/yr" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Job Description</label>
          <textarea rows="4" required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Requirements & Skills</label>
          <textarea rows="3" required value={formData.requirements} onChange={(e) => setFormData({ ...formData, requirements: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary">Publish Job</button>
      </form>
    </div>
  );
}
