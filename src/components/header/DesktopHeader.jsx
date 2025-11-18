import React from 'react';
import SearchBar from '../search/SearchBar';

const DesktopHeader = () => (
  <>
    <div className="container-header-inner">
      <div className="header-left">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg" alt="Airbnb" className="logo" />
      </div>
      <div className="header-center">
        <nav className="center-nav">
          <a href="#" className="nav-item-active">
            <img src='/src/assets/homes (2).png' alt="Homes" className="nav-icon" />
            <span className="homesspan">Homes</span>
          </a>
          <a href="#" className="nav-item">
            <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/1e24b1c9-b070-48d9-8a70-91aae3151830.png?im_w=240" alt="Experiences" className="nav-icon" />
            <span>Experiences</span>
            <span className="new-badge">New</span>
          </a>
          <a href="#" className="nav-item">
            <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/2bf5d36d-e731-4465-a8ef-91abbf2ae8ce.png?im_w=240" alt="Services" className="nav-icon" />
            <span>Services</span>
            <span className="tab-badge">New</span>
          </a>
        </nav>
      </div>
      <div className="header-right">
        <a href="#" className="become-host">Become a Host</a>
        <button className="icon-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20z" />
          </svg>
        </button>
        <button className="icon-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
      </div>
    </div>
    <SearchBar isMobile={false} />
  </>
);

export default DesktopHeader;
