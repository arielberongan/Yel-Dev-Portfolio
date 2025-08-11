'use client';

import React, { useState, useEffect, useRef } from 'react';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-=_+[]{}|;:,.<>?';

interface FuzzyTextProps {
  children: string;
  baseIntensity?: number;
  hoverIntensity?: number;
  enableHover?: boolean;
}

const FuzzyText: React.FC<FuzzyTextProps> = ({
  children,
  baseIntensity = 0.2,
  hoverIntensity = 0.6,
  enableHover = true,
}) => {
  const [displayText, setDisplayText] = useState(children);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const scramble = (intensity: number) => {
    let newText = '';
    for (let i = 0; i < children.length; i++) {
      if (Math.random() < intensity) {
        newText += CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      } else {
        newText += children[i];
      }
    }
    setDisplayText(newText);
  };

  useEffect(() => {
    const intensity = isHovering && enableHover ? hoverIntensity : baseIntensity;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      scramble(intensity);
    }, 100);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [children, isHovering, baseIntensity, hoverIntensity, enableHover]);

  return (
    <div
      onMouseEnter={() => enableHover && setIsHovering(true)}
      onMouseLeave={() => enableHover && setIsHovering(false)}
      className="font-mono text-6xl md:text-9xl font-bold tracking-tighter text-foreground"
      style={{
        minHeight: '1em', // Prevent layout shift
      }}
    >
      {displayText}
    </div>
  );
};

export default FuzzyText;