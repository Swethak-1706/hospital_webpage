import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Success() {
  const navigate = useNavigate();
  return (
    <div className="text-center py-5">
      <div className="card mx-auto shadow-sm" style={{ maxWidth: 540 }}>
        <div className="card-body">
          <h3 className="card-title text-primary">Success</h3>
          <p className="card-text">The operation completed successfully.</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary">Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

