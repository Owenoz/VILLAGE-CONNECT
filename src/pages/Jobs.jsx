import React, { useState } from 'react';
import './PageStyles.css';

const Jobs = () => {
  const [jobs] = useState([
    { id: 1, title: 'Farm Worker', company: 'Green Valley Farm', salary: '400K UGX/month', type: 'Full-time' },
    { id: 2, title: 'Shop Assistant', company: 'Kibiri Supermarket', salary: '350K UGX/month', type: 'Full-time' },
    { id: 3, title: 'Motorcycle Mechanic', company: 'Auto Garage', salary: '500K UGX/month', type: 'Full-time' },
    { id: 4, title: 'Cook', company: 'Village Restaurant', salary: '50K UGX/week', type: 'Part-time' },
  ]);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-icon">💼</div>
        <div>
          <h1>Job Board</h1>
          <p>Find local opportunities</p>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-primary">
          <span>📝</span>
          <span>Post Job</span>
        </button>
      </div>

      <div className="jobs-list">
        {jobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <h3>{job.title}</h3>
              <span className="job-type">{job.type}</span>
            </div>
            <div className="job-company">🏢 {job.company}</div>
            <div className="job-salary">💰 {job.salary}</div>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;
