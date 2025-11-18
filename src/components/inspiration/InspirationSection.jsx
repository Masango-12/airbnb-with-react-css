import React from 'react';

const InspirationSection = ({ isMobile }) => (
  <section className={isMobile ? "mobile-section inspiration" : "inspiration-container"}>
    <div className={isMobile ? "" : "container"}>
      <h2>Inspiration for future getaways</h2>
      {isMobile ? (
        <>
          <div className="mobile-inspiration-tabs">
            <button className="mobile-tab-btn active">Travel tips & inspiration</button>
            <button className="mobile-tab-btn">Airbnb-friendly apartments</button>
          </div>
          <div className="mobile-inspiration-links">
            <a href="#" className="mobile-inspiration-link">Family travel hub</a>
            <a href="#" className="mobile-inspiration-link">Family budget travel</a>
            <a href="#" className="mobile-inspiration-link">Vacation ideas for any budget</a>
            <a href="#" className="mobile-inspiration-link">Travel Europe on a budget</a>
            <a href="#" className="mobile-inspiration-link">Outdoor adventure</a>
            <a href="#" className="mobile-inspiration-link">Bucket list national parks</a>
          </div>
        </>
      ) : (
        <>
          <nav className="insp-tabs">
            <a href="#" className="active">Travel tips & inspiration</a>
            <a href="#">Airbnb-friendly apartments</a>
          </nav>
          <div className="insp-links">
            <a href="#"><strong>Family travel hub</strong><p>Tips and inspiration</p></a>
            <a href="#"><strong>Family budget travel</strong><p>Get there for less</p></a>
            <a href="#"><strong>Vacation ideas for any budget</strong><p>Make it special without making it spend</p></a>
            <a href="#"><strong>Travel Europe on a budget</strong><p>How to take the kids to Europe for less</p></a>
            <a href="#"><strong>Outdoor adventure</strong><p>Explore nature with the family</p></a>
            <a href="#"><strong>Bucket list national parks</strong><p>Must-see parks for family travel</p></a>
          </div>
          <div className="insp-linkss">
            <a href="#"><strong>Kid-friendly state parks</strong><p>Check out these family-friendly hikes</p></a>
          </div>
        </>
      )}
    </div>
  </section>
);

export default InspirationSection;
