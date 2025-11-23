import React from 'react';

const ConfettiPiece: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute animate-flow-up" style={style} />
);

const Confetti: React.FC = () => {
  const confettiPieces = Array.from({ length: 150 }).map((_, i) => {
    const colors = ['#ef4444', '#f97316', '#84cc16', '#22c55e', '#0ea5e9', '#8b5cf6', '#d946ef', '#f472b6'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 5; // 5px to 13px
    
    const style: React.CSSProperties = {
      left: `${Math.random() * 100}vw`,
      top: '100vh', // Start from the bottom
      width: `${size}px`,
      height: `${size}px`,
      backgroundColor: color,
      transform: `rotate(${Math.random() * 360}deg)`,
      animationDuration: `${Math.random() * 5 + 5}s`, // 5s to 10s
      animationDelay: `${Math.random() * 5}s`,
    };
    return <ConfettiPiece key={i} style={style} />;
  });

  return <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-30 pointer-events-none">{confettiPieces}</div>;
};

export default Confetti;