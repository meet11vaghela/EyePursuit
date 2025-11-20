import React, { useRef, useEffect, useCallback } from 'react';
import { Position, ExerciseSettings } from '../types';

interface ExerciseCanvasProps {
  settings: ExerciseSettings;
}

export const ExerciseCanvas: React.FC<ExerciseCanvasProps> = ({ settings }) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // We use refs for animation state to avoid React re-renders on every frame
  const pos = useRef<Position>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const target = useRef<Position>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const animationFrameId = useRef<number | null>(null);

  // Initialize random target
  const pickNewTarget = useCallback(() => {
    if (!containerRef.current) return;
    
    const padding = 50; // Keep dot away from very edges
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    
    const newX = Math.random() * (width - padding * 2) + padding;
    const newY = Math.random() * (height - padding * 2) + padding;
    
    target.current = { x: newX, y: newY };
  }, []);

  const animate = useCallback(() => {
    if (!settings.isPlaying || !dotRef.current) {
      animationFrameId.current = null;
      return;
    }

    const dx = target.current.x - pos.current.x;
    const dy = target.current.y - pos.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // If we are close to the target (within speed distance), snap and pick new target
    if (distance < settings.speed) {
      pos.current.x = target.current.x;
      pos.current.y = target.current.y;
      pickNewTarget();
    } else {
      // Normalized vector movement
      const vx = (dx / distance) * settings.speed;
      const vy = (dy / distance) * settings.speed;
      
      pos.current.x += vx;
      pos.current.y += vy;
    }

    // Direct DOM manipulation for performance
    dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    
    animationFrameId.current = requestAnimationFrame(animate);
  }, [settings.isPlaying, settings.speed, pickNewTarget]);

  // Handle Play/Pause toggle
  useEffect(() => {
    if (settings.isPlaying) {
      // If starting, ensure we have a valid target and kick off loop
      if (!animationFrameId.current) {
        if (target.current.x === pos.current.x && target.current.y === pos.current.y) {
             pickNewTarget();
        }
        animationFrameId.current = requestAnimationFrame(animate);
      }
    } else {
      // Stop loop
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
    }
    
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [settings.isPlaying, animate, pickNewTarget]);

  // Handle Window Resize to keep dot in bounds
  useEffect(() => {
    const handleResize = () => {
       // If dot is out of bounds after resize, reset to center
       if (containerRef.current) {
         const w = containerRef.current.clientWidth;
         const h = containerRef.current.clientHeight;
         if (pos.current.x > w || pos.current.y > h) {
            pos.current = { x: w/2, y: h/2 };
            if (dotRef.current) {
                 dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
            }
         }
       }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Initial Center Position
  useEffect(() => {
     if (containerRef.current && dotRef.current && !settings.isPlaying) {
        // Center it initially
        const cx = containerRef.current.clientWidth / 2;
        const cy = containerRef.current.clientHeight / 2;
        pos.current = { x: cx, y: cy };
        target.current = { x: cx, y: cy };
        dotRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
     }
  }, [settings.isPlaying]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full overflow-hidden bg-white cursor-none pointer-events-none"
    >
      <div
        ref={dotRef}
        className="absolute bg-black rounded-full will-change-transform shadow-sm"
        style={{
          width: `${settings.dotSize}px`,
          height: `${settings.dotSize}px`,
          left: 0,
          top: 0,
          // Centering the dot on its coordinate
          marginLeft: `-${settings.dotSize / 2}px`,
          marginTop: `-${settings.dotSize / 2}px`,
        }}
      />
    </div>
  );
};
