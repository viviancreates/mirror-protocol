import { CursorPoint } from "../hooks/useCursorTracking";
import { SessionSummary, BehavioralState } from "../types/sessions";

export function analyzeSession(
  points: CursorPoint[]
): SessionSummary {
  if (points.length === 0) {
    return {
      averageVelocity: 0,
      dominantState: "calm",
      movementCount: 0,
      sessionDuration: 0,
    };
  }

  const averageVelocity =
    points.reduce((sum, point) => sum + point.velocity, 0) /
    points.length;

  let dominantState: BehavioralState = "wandering";

  if (averageVelocity < 0.3) {
    dominantState = "calm";
  } else if (averageVelocity > 1) {
    dominantState = "frantic";
  }

  const sessionDuration =
    points[points.length - 1].timestamp -
    points[0].timestamp;

  return {
    averageVelocity,
    dominantState,
    movementCount: points.length,
    sessionDuration,
  };
}
