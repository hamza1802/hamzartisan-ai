import React, { useEffect, useState } from 'react';

interface CustomCursorProps {
  enabled: boolean;
  accentColor: string;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled, accentColor }) => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.closest('button') ||
          target.closest('a') ||
          target.classList.contains('cursor-pointer'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseDown = () => setIsMouseDown(true);
    const onMouseUp = () => setIsMouseDown(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Small Precision Dot */}
      <div
        className="pointer-events-none fixed z-[9999] rounded-full transition-transform duration-75 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: '8px',
          height: '8px',
          backgroundColor: accentColor || '#e6c894',
          transform: `translate(-50%, -50%) scale(${isMouseDown ? 0.6 : isHovered ? 1.5 : 1})`,
        }}
      />
      {/* Outer Magnetic Fluid Ring */}
      <div
        className="pointer-events-none fixed z-[9998] rounded-full border transition-all duration-300 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovered ? '56px' : '32px',
          height: isHovered ? '56px' : '32px',
          borderColor: accentColor ? `${accentColor}80` : 'rgba(230, 200, 148, 0.4)',
          transform: `translate(-50%, -50%) scale(${isMouseDown ? 0.8 : 1})`,
          backgroundColor: isHovered ? (accentColor ? `${accentColor}15` : 'rgba(230, 200, 148, 0.08)') : 'transparent',
          backdropFilter: isHovered ? 'blur(2px)' : 'none',
        }}
      />
    </>
  );
};
