"use client";

import { useEffect, useState } from "react";

export type CursorPoint = {
  x: number;
  y: number;
  timestamp: number;
  velocity: number;
};

export function useCursorTracking() {
  const [points, setPoints] = useState<CursorPoint[]>([]);

  useEffect(() => {
    let previousX = 0;
    let previousY = 0;
    let previousTime = Date.now();

    const handleMouseMove = (event: MouseEvent) => {
      const currentTime = Date.now();

      const dx = event.clientX - previousX;
      const dy = event.clientY - previousY;

      const distance = Math.sqrt(dx * dx + dy * dy);

      const dt = currentTime - previousTime || 1;

      const velocity = distance / dt;

      const newPoint: CursorPoint = {
        x: event.clientX,
        y: event.clientY,
        timestamp: currentTime,
        velocity,
      };

      setPoints((prev) => [...prev.slice(-120), newPoint]);

      previousX = event.clientX;
      previousY = event.clientY;
      previousTime = currentTime;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return points;
}