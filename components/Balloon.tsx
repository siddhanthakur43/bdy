import React from 'react';

const Balloon: React.FC = () => {
  const colors = ['#ef4444', '#f97316', '#84cc16', '#22c55e', '#0ea5e9', '#8b5cf6', '#d946ef'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const size = Math.random() * 30 + 30; // 30px to 60px
  
  const style: React.CSSProperties = {
    left: `${Math.random() * 95}vw`, // 95 to keep it within screen
    animationDuration: `${Math.random() * 8 + 7}s`, // 7s to 15s
    animationDelay: `${Math.random() * 0.5}s`, // Reduced delay for faster appearance
    width: `${size}px`,
    height: `${size * 1.2}px`, // slightly elongated
    position: 'absolute',
    bottom: `-${size * 1.2}px`, // start from below the screen
  };

  return (
    <div style={style} className="animate-fly z-10 flex flex-col items-center">
        <div style={{ backgroundColor: color, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }} className="w-full h-full" />
        <div style={{ 
            width: '2px', 
            height: `${size * 0.5}px`, 
            backgroundColor: 'rgba(0,0,0,0.3)', 
        }} />
    </div>
  );
};

export default Balloon;