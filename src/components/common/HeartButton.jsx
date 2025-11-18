import React from 'react';

const HeartButton = () => (
  <button className="heart" aria-label="save">
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 28c7.167-4.885 14.333-10.884 14.333-18.109 0-1.849-.699-3.697-2.099-5.108-1.399-1.41-3.233-2.116-5.067-2.116-1.834 0-3.668.706-5.067 2.116L16 6.772l-2.099-2.116c-1.4-1.41-3.234-2.116-5.068-2.116-1.834 0-3.668.706-5.067 2.116C2.366 6.194 1.667 8.042 1.667 9.891c0 7.225 7.167 13.225 14.333 18.11z" />
    </svg>
  </button>
);

export default HeartButton;
