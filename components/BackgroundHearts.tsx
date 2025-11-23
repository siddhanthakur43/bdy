
import React from 'react';

const Heart: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute animate-float" style={style}>
    <svg width="40" height="40" viewBox="0 0 24 24" fill="#ef4444" stroke="#ffffff" strokeWidth="1">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  </div>
);

const BackgroundHearts: React.FC = () => {
  const hearts = Array.from({ length: 20 }).map((_, i) => {
    const style: React.CSSProperties = {
      left: `${Math.random() * 100}vw`,
      top: '100vh', // Start hearts from the bottom of the screen
      animationDuration: `${Math.random() * 5 + 5}s`, // 5s to 10s
      animationDelay: `${Math.random() * 5}s`,
    };
    return <Heart key={i} style={style} />;
  });

  return <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">{hearts}</div>;
};

export default BackgroundHearts;