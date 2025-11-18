import React, { useState, useEffect } from 'react';
import Header from './components/header/Header';
import PropertySection from './components/properties/PropertySection';
import InspirationSection from './components/inspiration/InspirationSection';
import Footer from './components/footer/Footer';
import BottomNavigation from './components/navigation/BottomNavigation';
import propertyData from './data/propertyData';
import './styles/global.css';

// Custom hook for responsive design
const useResponsive = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile;
};

// Main App Component
function App() {
  const isMobile = useResponsive();

  return (
    <div className={isMobile ? "mobile-view" : "Desktop-view"}>
      <Header isMobile={isMobile} />
      
      <main className={isMobile ? "mobile-main" : "main-content"}>
        <PropertySection 
          title="Popular homes in Wouri" 
          properties={propertyData.wouri} 
          isMobile={isMobile}
        />
        <PropertySection 
          title="Available next month in Paris" 
          properties={propertyData.paris} 
          isMobile={isMobile}
        />
        <PropertySection 
          title="Stay in London" 
          properties={propertyData.london} 
          isMobile={isMobile}
        />
        <InspirationSection isMobile={isMobile} />
      </main>

      <Footer isMobile={isMobile} />
      {isMobile && <BottomNavigation />}
    </div>
  );
}

export default App;
