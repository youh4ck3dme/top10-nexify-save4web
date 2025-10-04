import React, { ReactNode } from 'react';

interface HolographicCardProps {
  children: ReactNode;
  delay: number;
}

const HolographicCard: React.FC<HolographicCardProps> = ({ children, delay }) => {
  const delayClass = `transition-delay-${delay}`;

  return (
    <div className={`holographic-card ${delayClass}`}>
      {children}
    </div>
  );
};

export default HolographicCard;