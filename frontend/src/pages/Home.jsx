import { useState, useEffect } from 'react';
import API from '../api/axios';
import JobCard from '../components/JobCard';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/jobs', {
        params: { search, location, jobType },
      });
      setJobs(data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [jobType]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="container">
      <h1>Find Your Next Career Opportunity</h1>
      <p style={{ color: 'var(--muted)' }}>
        Explore internships, entry-level roles, and full-time positions.
      </p>

      <form className="filter-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Job title or keyword..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location (e.g., Pune, Remote)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
          <option value="">All Job Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading ? (
        <p style={{ marginTop: '20px' }}>Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p style={{ marginTop: '20px' }}>No jobs found matching your criteria.</p>
      ) : (
        <div className="grid">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
