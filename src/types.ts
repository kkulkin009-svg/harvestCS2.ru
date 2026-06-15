export interface CheatReport {
  detectedCheats: string[];
  probabilityScore: number;
  verdict: "DEFINITIVE CHEATING" | "HIGHLY SUSPICIOUS (WATCH DEMO)" | "MINOR SUSPICION" | "CLEAN / LEGITIMATE" | string;
  telemetryAnalysis: string;
  visualReconstruction: string;
  recommendedActions: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "model";
  text: string;
  timestamp: string;
}
