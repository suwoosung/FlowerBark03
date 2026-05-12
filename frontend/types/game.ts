export interface GameResult {
  gameId: string;
  score: number;
  playTime: number; // seconds
  rank?: number;
  playedAt: string;
}

export interface GameSession {
  isActive: boolean;
  currentLevel: number;
  combo: number;
  totalScore: number;
}