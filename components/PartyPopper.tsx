
import React from 'react';

const PopperPiece: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute animate-blast" style={style} />
);

const PartyPopper: React.FC = () => {
  const pieces = Array.from({ length: 100 }).map((_, i) => {
    const colors = ['#ef4444', '#f97316', '#84cc16', '#22c55e', '#0ea5e9', '#8b5cf6', '#d946ef', '#f472b6', '#fbbf24', '#fde047'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 10 + 6; // 6px to 16px

    // Random trajectory
    const angle = Math.random() * Math.PI * 2; // Full circle
    const radius = Math.random() * 400 + 150; // Blast radius
    const translateX = Math.cos(angle) * radius;
    const translateY = Math.sin(angle) * radius + 200; // Add gravity effect

    const style: React.CSSProperties = {
      left: '50%',
      top: '50%',
      width: `${size}px`,
      height: `${size / 1.5}px`, // Rectangular shape
      backgroundColor: color,
      '--tx': `${translateX}px`,
      '--ty': `${translateY}px`,
      animationDelay: `${Math.random() * 0.2}s`,
    } as React.CSSProperties;

    return <PopperPiece key={i} style={style} />;
  });

  return <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-40 pointer-events-none">{pieces}</div>;
};

export default PartyPopper;
