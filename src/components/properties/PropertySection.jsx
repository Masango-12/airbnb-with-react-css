import React, { useRef, useState, useEffect, useCallback, useLayoutEffect } from 'react';
import PropertyCard from './PropertyCard';
import CarouselArrows from '../common/CarouselArrows';

const CARD_GAP = 14; // Gap between cards in pixels (reduced from 16px to 14px)
const VISIBLE_CARDS = 6; // Number of cards to show at once

const PropertySection = ({ title, properties, isMobile }) => {
  const scrollContainerRef = useRef(null);
  const [showArrows, setShowArrows] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  // Calculate card width based on container width and number of visible cards
  useLayoutEffect(() => {
    if (!scrollContainerRef.current) return;
    
    const updateCardWidth = () => {
      const container = scrollContainerRef.current;
      if (!container) return;
      
      const containerWidth = container.clientWidth;
      const totalGapWidth = (VISIBLE_CARDS - 1) * CARD_GAP;
      const newCardWidth = (containerWidth - totalGapWidth) / VISIBLE_CARDS;
      
      setCardWidth(newCardWidth);
      setContainerWidth(containerWidth);
    };
    
    updateCardWidth();
    
    const resizeObserver = new ResizeObserver(updateCardWidth);
    resizeObserver.observe(scrollContainerRef.current);
    
    return () => resizeObserver.disconnect();
  }, [properties]);

  const checkScrollPosition = useCallback(() => {
    if (!scrollContainerRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    const isAtStart = scrollLeft < 10;
    const isAtEnd = Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 10;
    
    setCanScrollLeft(!isAtStart);
    setCanScrollRight(!isAtEnd);
    
    const needsArrows = scrollWidth > clientWidth;
    setShowArrows(needsArrows);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    checkScrollPosition();
    
    const handleScroll = () => {
      checkScrollPosition();
    };
    
    container.addEventListener('scroll', handleScroll, { passive: true });
    
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        checkScrollPosition();
      }, 150);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, [checkScrollPosition, properties]);

  const scroll = useCallback((direction) => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const scrollAmount = cardWidth + CARD_GAP;
    
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  }, [cardWidth]);
  
  // Handle scroll snap on touch devices
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || isMobile) return;
    
    let startX;
    let scrollLeft;
    let isDown = false;
    
    const handleMouseDown = (e) => {
      isDown = true;
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
      container.style.scrollBehavior = 'auto';
      container.style.cursor = 'grabbing';
    };
    
    const handleMouseLeave = () => {
      isDown = false;
      container.style.cursor = 'grab';
    };
    
    const handleMouseUp = () => {
      isDown = false;
      container.style.scrollBehavior = 'smooth';
      container.style.cursor = 'grab';
      
      // Snap to nearest card
      const scrollPos = container.scrollLeft;
      const cardScrollAmount = cardWidth + CARD_GAP;
      const snapPosition = Math.round(scrollPos / cardScrollAmount) * cardScrollAmount;
      
      container.scrollTo({
        left: snapPosition,
        behavior: 'smooth'
      });
    };
    
    const handleMouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 1.5; // Scroll speed
      container.scrollLeft = scrollLeft - walk;
    };
    
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile, cardWidth]);

  return (
    <section className={isMobile ? "mobile-section" : "rail container"}>
      <div className={isMobile ? "mobile-section-header" : "rail-header"} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 className={isMobile ? "" : "rail-title"} style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          {title}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" style={{ display: 'block', fill: 'none', height: '12px', width: '12px', stroke: 'currentcolor', strokeWidth: '5.33333', overflow: 'visible' }}>
            <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28" />
          </svg>
        </h2>
        {!isMobile && showArrows && (
          <div style={{ display: 'flex', gap: '8px' }}>
            <CarouselArrows 
              onPrev={() => scroll('left')} 
              onNext={() => scroll('right')}
              canScrollLeft={canScrollLeft}
              canScrollRight={canScrollRight}
            />
          </div>
        )}
      </div>
      <div className="property-section-container" style={{ position: 'relative' }}>
        <div 
          ref={scrollContainerRef}
          className={isMobile ? "mobile-cards-scroll" : "scroll-row"}
          style={{
            overflowX: 'auto',
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none',
            position: 'relative',
            padding: '0 40px 20px 0',
            marginRight: '-40px',
            cursor: isMobile ? 'grab' : 'grab',
            userSelect: 'none',
            scrollSnapType: isMobile ? 'x mandatory' : 'none',
            WebkitOverflowScrolling: 'touch',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': {
              display: 'none'
            }
          }}
        >
          <div style={{ 
            display: 'flex', 
            gap: `${CARD_GAP}px`,
            width: 'fit-content',
            minWidth: '100%',
            padding: '0 0 16px 0'
          }}>
            {properties.map((property, index) => (
              <div 
                key={property.id} 
                style={{
                  flex: `0 0 ${cardWidth}px`,
                  scrollSnapAlign: isMobile ? 'start' : 'none',
                  position: 'relative'
                }}
              >
                <PropertyCard property={property} isMobile={isMobile} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertySection;
