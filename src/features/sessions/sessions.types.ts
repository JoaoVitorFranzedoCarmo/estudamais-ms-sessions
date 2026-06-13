export interface StudySession {
  id: string;
  userId: string;
  theme: string;
  durationMinutes: number;
  score: number | null;
  efficiencyIndex: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSessionInput {
  userId: string;
  theme: string;
  durationMinutes: number;
  score?: number | null;
}

export interface UpdateSessionInput {
  theme?: string;
  durationMinutes?: number;
  score?: number | null;
}
