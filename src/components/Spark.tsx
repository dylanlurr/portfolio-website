import React, { useState, useEffect } from 'react';

const Spark = ({ size, color, x, y, onAnimationEnd }) => {
  const [opacity, setOpacity] = useState(1);
  const [scale, setScale] = useState(0);
  const [positionY, setPositionY] = useState(y);

  useEffect(() => {
    const animationDuration = 600; // ms

    // Scale up
    setTimeout(() => setScale(1), 0);

    // Fade out and move up
    setTimeout(() => {
      setOpacity(0);
      setPositionY(y - 20); // Move up by 20px
    }, animationDuration / 2);

    // Remove spark after animation
    const timer = setTimeout(onAnimationEnd, animationDuration);
    return () => clearTimeout(timer);
  }, [onAnimationEnd, y]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: positionY - size / 2,
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: '50%',
        opacity: opacity,
        transform: `scale(${scale})`,
        transition: 'transform 0.3s ease-out, opacity 0.3s ease-in, top 0.3s ease-out',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};

export default Spark;
