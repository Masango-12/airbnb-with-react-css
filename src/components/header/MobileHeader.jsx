import React from 'react';
import SearchBar from '../search/SearchBar';

const MobileHeader = () => (
  <header className="mobile-header">
    <SearchBar isMobile={true} />
    <nav className="mobile-nav">
      <a href="#" className="nav-tab active">
        <img src="/src/assets/homes (2).png" alt="Homes" className="mobile-icon" />
        <span>Homes</span>
      </a>
      <a href="#" className="mobile-nav-tab">
        <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/1e24b1c9-b070-48d9-8a70-91aae3151830.png?im_w=240" alt="Experiences" className="mobile-icon" />
        <span>Experiences</span>
        <span className="mobile-badge">New</span>
      </a>
      <a href="#" className="nav-tab">
        <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/2bf5d36d-e731-4465-a8ef-91abbf2ae8ce.png?im_w=240" alt="Services" className="mobile-icons" />
        <span>Services</span>
        <span className="mobile-badge">New</span>
      </a>
    </nav>
  </header>
);

export default MobileHeader;
