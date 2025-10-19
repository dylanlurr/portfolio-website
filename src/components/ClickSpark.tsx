import React, { useState, useCallback } from 'react';
import Spark from './Spark'; // Assuming Spark.tsx is in the same directory

const ClickSpark = ({ children }) => {
  const [sparks, setSparks] = useState([]);

  const createSpark = useCallback((e) => {
    const newSpark = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      size: Math.random() * 10 + 5, // Random size between 5 and 15
      color: `hsl(${Math.random() * 360}, 70%, 70%)`, // Random color
    };
    setSparks((prevSparks) => [...prevSparks, newSpark]);
  }, []);

  const removeSpark = useCallback((id) => {
    setSparks((prevSparks) => prevSparks.filter((spark) => spark.id !== id));
  }, []);

  return (
    <div onClick={createSpark} style={{ position: 'relative', width: '100%', height: '100%' }}>
      {children}
      {sparks.map((spark) => (
        <Spark
          key={spark.id}
          x={spark.x}
          y={spark.y}
          size={spark.size}
          color={spark.color}
          onAnimationEnd={() => removeSpark(spark.id)}
        />
      ))}
    </div>
  );
};

export default ClickSpark;
