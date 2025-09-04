import React from 'react';

const ParaText = ({ text }) => {
  return (
    <p
      style={{
        fontFamily: 'Rubik, sans-serif',
        fontWeight: '300',
        fontSize: '18px',
        color: '#1D2226',
        lineHeight: '1.1',
        opacity: '0.6',
      }}
    >
      {text}
    </p>
  );
};

export default ParaText;
