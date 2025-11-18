import React from 'react';

const SearchBar = ({ isMobile }) => {
  if (isMobile) {
    return (
      <div className="mobile-search">
        <div className="search-bar">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <input type="text" placeholder="Start your Search" className="mobile-search-input" />
        </div>
      </div>
    );
  }

  return (
    <div className="search-container">
      <div className="search-pill">
        <form className="search-form">
          <div className="pill-section">
            <label className="pill-label">Where</label>
            <input type="text" placeholder="Search destinations" />
          </div>
          <div className="pill-section">
            <label className="pill-label">Check in</label>
            <input type="text" placeholder="Add dates" />
          </div>
          <div className="pill-section">
            <label className="pill-label">Check out</label>
            <input type="text" placeholder="Add dates" />
          </div>
          <div className="pill-section">
            <label className="pill-label">Who</label>
            <input type="text" placeholder="Add guests" />
          </div>
          <button type="submit" className="search-circle">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;
