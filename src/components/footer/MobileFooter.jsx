import React from 'react';

const MobileFooter = () => (
  <footer className="mobile-footer">
    <div className="mobile-footer-section">
      <h4>Support</h4>
      <div className="mobile-footer-links">
        <a href="#">Help Center</a>
        <a href="#">AirCover</a>
        <a href="#">Anti-discrimination</a>
        <a href="#">Disability support</a>
        <a href="#">Cancellation options</a>
        <a href="#">Report neighborhood concern</a>
      </div>
    </div>
    <div className="mobile-footer-section">
      <h4>Hosting</h4>
      <div className="mobile-footer-links">
        <a href="#">Airbnb your home</a>
        <a href="#">Airbnb your experience</a>
        <a href="#">Airbnb your service</a>
        <a href="#">AirCover for Hosts</a>
        <a href="#">Hosting resources</a>
        <a href="#">Community forum</a>
        <a href="#">Hosting responsibly</a>
        <a href="#">Airbnb-friendly apartments</a>
        <a href="#">Join a free Hosting class</a>
        <a href="#">Find a co-host</a>
      </div>
    </div>
    <div className="mobile-footer-section">
      <h4>Airbnb</h4>
      <div className="mobile-footer-links">
        <a href="#">2025 Summer Release</a>
        <a href="#">Newsroom</a>
        <a href="#">Careers</a>
        <a href="#">Investors</a>
        <a href="#">Gift cards</a>
        <a href="#">Airbnb.org emergency stays</a>
      </div>
    </div>
    <div className="mobile-footer-bottom">
      <div className="mobile-footer-legal">
        <span>© 2025 Airbnb, Inc.</span>
        <a href="#">Terms</a>
        <a href="#">Privacy</a>
        <a href="#">Sitemap</a>
      </div>
      <div className="mobile-footer-settings">
        <button className="mobile-language-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20z" />
          </svg>
          English (US)
        </button>
        <button className="mobile-currency-btn">$ USD</button>
      </div>
      <div className="mobile-social-links">
        <a href="https://facebook.com">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2c0-2 1.2-3 3-3h2v3h-1c-1 0-1 .5-1 1v1h3l-1 3h-2v7A10 10 0 0 0 22 12" />
          </svg>
        </a>
        <a href="https://x.com">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h3l-7.5 9 7.5 11h-6l-4.5-6-4.5 6H3l7.5-10L3 2h6l4 5z" />
          </svg>
        </a>
        <a href="https://instagram.com">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-2a1 1 0 100 2 1 1 0 000-2z" />
          </svg>
        </a>
      </div>
    </div>
  </footer>
);

export default MobileFooter;
