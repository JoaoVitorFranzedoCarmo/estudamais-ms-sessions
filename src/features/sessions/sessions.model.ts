import { Schema, model, Document } from "mongoose";

export interface SessionDocument extends Document {
  userId: string;
  theme: string;
  durationMinutes: number;
  score: number | null;
  efficiencyIndex: number | null;
  createdAt: Date;
  updatedAt: Date;
}

const sessionSchema = new Schema<SessionDocument>(
  {
    userId: { type: String, required: true, index: true },
    theme: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    score: { type: Number, default: null },
    efficiencyIndex: { type: Number, default: null }
  },
  { timestamps: true }
);

export const SessionModel = model<SessionDocument>("Session", sessionSchema);
