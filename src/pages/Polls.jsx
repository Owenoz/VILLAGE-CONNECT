import React, { useState } from 'react';
import './PageStyles.css';

const Polls = () => {
  const [polls] = useState([
    {
      id: 1,
      question: 'Should we build a new community center?',
      options: [
        { text: 'Yes', votes: 145, percent: 72 },
        { text: 'No', votes: 56, percent: 28 }
      ],
      totalVotes: 201,
      endsIn: '2 days'
    },
    {
      id: 2,
      question: 'What time should the market open?',
      options: [
        { text: '6:00 AM', votes: 89, percent: 45 },
        { text: '7:00 AM', votes: 67, percent: 34 },
        { text: '8:00 AM', votes: 42, percent: 21 }
      ],
      totalVotes: 198,
      endsIn: '5 days'
    }
  ]);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-icon">📊</div>
        <div>
          <h1>Community Polls</h1>
          <p>Your voice matters</p>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-primary">
          <span>➕</span>
          <span>Create Poll</span>
        </button>
      </div>

      <div className="polls-container">
        {polls.map(poll => (
          <div key={poll.id} className="poll-card">
            <h3>{poll.question}</h3>
            <div className="poll-options">
              {poll.options.map((option, index) => (
                <button key={index} className="poll-option">
                  <div className="poll-option-info">
                    <span>{option.text}</span>
                    <span>{option.votes} votes</span>
                  </div>
                  <div className="poll-bar">
                    <div className="poll-bar-fill" style={{ width: `${option.percent}%` }}></div>
                  </div>
                  <div className="poll-percent">{option.percent}%</div>
                </button>
              ))}
            </div>
            <div className="poll-footer">
              <span>📊 {poll.totalVotes} total votes</span>
              <span>⏱️ Ends in {poll.endsIn}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Polls;
