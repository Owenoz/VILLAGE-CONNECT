import React, { useState } from 'react';
import './PageStyles.css';

const Social = () => {
  const [posts] = useState([
    {
      id: 1,
      author: 'John Musa',
      avatar: '👨‍🌾',
      time: '2 hours ago',
      content: 'The harvest festival preparations are going well! See you all this weekend 🎉',
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      author: 'Sarah Nambi',
      avatar: '👩‍⚕️',
      time: '5 hours ago',
      content: 'Free health checkup at the community center tomorrow morning. First come, first served!',
      likes: 45,
      comments: 12
    },
    {
      id: 3,
      author: 'Peter Okello',
      avatar: '👨‍🏫',
      time: '1 day ago',
      content: 'Looking for volunteers to help paint the school. Contact me if interested 🎨',
      likes: 18,
      comments: 8
    }
  ]);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-icon">📱</div>
        <div>
          <h1>Social Feed</h1>
          <p>Stay connected with your community</p>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-primary">
          <span>✏️</span>
          <span>New Post</span>
        </button>
      </div>

      <div className="posts-container">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <div className="post-avatar">{post.author.avatar}</div>
              <div className="post-info">
                <div className="post-author">{post.author}</div>
                <div className="post-time">{post.time}</div>
              </div>
            </div>
            <div className="post-content">{post.content}</div>
            <div className="post-actions">
              <button className="post-action-btn">
                <span>❤️</span>
                <span>{post.likes}</span>
              </button>
              <button className="post-action-btn">
                <span>💬</span>
                <span>{post.comments}</span>
              </button>
              <button className="post-action-btn">
                <span>🔄</span>
                <span>Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Social;
