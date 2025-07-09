// src/components/BackgroundWrapper.js
import React from 'react'
const BackgroundWrapper = ({ children }) => {
    return (
      <div
        style={{
          backgroundImage: 'url("hero.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            padding: '40px',
            borderRadius: '16px',
            maxWidth: '500px',
            width: '100%',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          }}
        >
          {children}
        </div>
      </div>
    );
  };
  
  export default BackgroundWrapper;
  

