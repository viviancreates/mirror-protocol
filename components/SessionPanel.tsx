"use client";

import { CursorPoint } from "../hooks/useCursorTracking";
import { analyzeSession } from "../lib/analyzeSession";
import { saveMirrorSession } from "../lib/sessionStorage";

type Props = {
  points: CursorPoint[];
};

export default function SessionPanel({ points }: Props) {
  const summary = analyzeSession(points);

  const handleSave = () => {
  saveMirrorSession(summary);
};

  return (
    <div className="absolute top-6 left-6 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-5 w-72 text-white">
      <h2 className="text-lg font-medium mb-4">
        Mirror Session
      </h2>

      <div className="space-y-2 text-sm text-neutral-300">
        <p>
          Behavioral State:{" "}
          <span className="text-white">
            {summary.dominantState}
          </span>
        </p>

        <p>
          Average Velocity:{" "}
          <span className="text-white">
            {summary.averageVelocity.toFixed(2)}
          </span>
        </p>

        <p>
          Movements:{" "}
          <span className="text-white">
            {summary.movementCount}
          </span>
        </p>

        <p>
          Session Duration:{" "}
          <span className="text-white">
            {(summary.sessionDuration / 1000).toFixed(1)}s
          </span>
        </p>
        
      </div>

      <button
  onClick={handleSave}
  className="mt-5 w-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-500 rounded-xl py-2 text-sm"
>
  Save Session
</button>
    </div>
  );
}