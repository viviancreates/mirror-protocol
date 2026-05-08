export type BehavioralState =
  | "calm"
  | "frantic"
  | "wandering";

export type SessionSummary = {
  averageVelocity: number;
  dominantState: BehavioralState;
  movementCount: number;
  sessionDuration: number;
};