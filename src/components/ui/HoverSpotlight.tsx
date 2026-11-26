import { useState, useRef, type ReactNode, useCallback } from 'react';

interface HoverSpotlightProps {
  children: ReactNode;
  className?: string;
}

/**
 * HoverSpotlight adds a soft radial spotlight that follows the cursor
 * within the element's bounds. Used on TechStack tiles.
 */
export function HoverSpotlight({ children, className = '' }: HoverSpotlightProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }, []);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Spotlight overlay */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(194,86,47,0.12) 0%, transparent 65%)`,
            opacity: 1,
          }}
        />
      )}
      {children}
    </div>
  );
}
