"use client";

import { CursorPoint } from "../hooks/useCursorTracking";

type Props = {
  points: CursorPoint[];
};

export default function CursorTrail({ points }: Props) {
  return (
    <>
      {points.map((point, index) => {
        const velocityScale = Math.min(point.velocity * 20, 40);
        
        const size = 10 + velocityScale;

        let color = "rgba(255,255,255,0.15)";

        if (point.velocity < 0.3) {
          color = "rgba(120,160,255,0.18)";
        } else if (point.velocity > 1) {
          color = "rgba(255,120,120,0.2)";
        } else {
          color = "rgba(220,220,255,0.15)";
        }

        return (
          <div
            key={index}
            className="pointer-events-none fixed rounded-full blur-xl"
            style={{
              left: point.x,
              top: point.y,
              width: size,
              height: size,
              background: color,
              transform: "translate(-50%, -50%)",
              opacity: index / points.length / 2.5,
              transition: "all 0.08s linear",
            }}
          />
        );
      })}
    </>
  );
}