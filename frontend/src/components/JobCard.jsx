import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <h3>{job.title}</h3>
        <span className="badge">{job.jobType}</span>
      </div>
      <p style={{ color: 'var(--muted)', margin: '6px 0' }}>
        <strong>{job.company}</strong> • {job.location}
      </p>
      <p style={{ fontWeight: '600', color: 'var(--success)', marginBottom: '12px' }}>
        {job.salary || 'Competitive Salary'}
      </p>
      <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '16px' }}>
        {job.description.substring(0, 100)}...
      </p>
      <Link to={`/jobs/${job._id}`} className="btn btn-primary">
        View & Apply
      </Link>
    </div>
  );
}
