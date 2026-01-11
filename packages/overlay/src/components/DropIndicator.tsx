import React, { useState, useEffect } from 'react';

interface DropIndicatorProps {
  targetElement: HTMLElement;
  position: 'before' | 'after';
}

export function DropIndicator({ targetElement, position }: DropIndicatorProps) {
  const [bounds, setBounds] = useState<DOMRect | null>(null);

  useEffect(() => {
    const updateBounds = () => {
      setBounds(targetElement.getBoundingClientRect());
    };

    updateBounds();

    // Update on scroll/resize
    window.addEventListener('scroll', updateBounds, true);
    window.addEventListener('resize', updateBounds);

    return () => {
      window.removeEventListener('scroll', updateBounds, true);
      window.removeEventListener('resize', updateBounds);
    };
  }, [targetElement]);

  if (!bounds) return null;

  // Calculate indicator position
  const indicatorY = position === 'before' ? bounds.top : bounds.bottom;
  const padding = 8; // Extend beyond element width

  return (
    <div
      className="mowse-drop-indicator"
      style={{
        left: bounds.left - padding,
        top: indicatorY - 1.5, // Center the 3px line
        width: bounds.width + padding * 2,
      }}
    />
  );
}
