import React from 'react';
import '../../styles/carousel-arrows.css';

const CarouselArrows = ({ onPrev, onNext, canScrollLeft = true, canScrollRight = true, style = {} }) => (
  <div className="carousel-arrows" style={style}>
    <button 
      className={`carousel-arrow carousel-arrow-prev ${!canScrollLeft ? 'disabled' : ''}`} 
      onClick={onPrev}
      aria-label="Previous slide"
      disabled={!canScrollLeft}
    >
      <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false">
        <path d="m13.7 16.29a1 1 0 1 1 -1.42 1.41l-8-8a1 1 0 0 1 0-1.41l8-8a1 1 0 1 1 1.42 1.41l-7.29 7.29z" fillRule="evenodd" />
      </svg>
    </button>
    <button 
      className={`carousel-arrow carousel-arrow-next ${!canScrollRight ? 'disabled' : ''}`} 
      onClick={onNext}
      aria-label="Next slide"
      disabled={!canScrollRight}
    >
      <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false">
        <path d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1 -1.42-1.41l7.29-7.29z" fillRule="evenodd" />
      </svg>
    </button>
  </div>
);

export default CarouselArrows;
