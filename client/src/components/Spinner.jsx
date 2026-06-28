import React from 'react';

/**
 * Reusable loading spinner.
 * Shows a loading wheel with text under it.
 */
const Spinner = ({ message = 'Loading...' }) => {
  return (
    <div className="spinner-container" aria-label="Loading content">
      <div className="spinner-ring">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      {message && <p className="spinner-text">{message}</p>}
    </div>
  );
};

export default Spinner;
