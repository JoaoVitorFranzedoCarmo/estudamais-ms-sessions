import { SessionModel, SessionDocument } from "./sessions.model";
import { CreateSessionInput, StudySession, UpdateSessionInput } from "./sessions.types";

export interface ISessionRepository {
  create(input: CreateSessionInput & { efficiencyIndex: number | null }): Promise<StudySession>;
  findById(id: string): Promise<StudySession | null>;
  findByUserId(userId: string): Promise<StudySession[]>;
  update(
    id: string,
    input: UpdateSessionInput & { efficiencyIndex?: number | null }
  ): Promise<StudySession | null>;
  delete(id: string): Promise<boolean>;
}

function toStudySession(doc: SessionDocument): StudySession {
  return {
    id: doc.id,
    userId: doc.userId,
    theme: doc.theme,
    durationMinutes: doc.durationMinutes,
    score: doc.score,
    efficiencyIndex: doc.efficiencyIndex,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt
  };
}

export class MongoSessionRepository implements ISessionRepository {
  async create(
    input: CreateSessionInput & { efficiencyIndex: number | null }
  ): Promise<StudySession> {
    const doc = await SessionModel.create({
      userId: input.userId,
      theme: input.theme,
      durationMinutes: input.durationMinutes,
      score: input.score ?? null,
      efficiencyIndex: input.efficiencyIndex
    });

    return toStudySession(doc);
  }

  async findById(id: string): Promise<StudySession | null> {
    const doc = await SessionModel.findById(id);
    return doc ? toStudySession(doc) : null;
  }

  async findByUserId(userId: string): Promise<StudySession[]> {
    const docs = await SessionModel.find({ userId }).sort({ createdAt: -1 });
    return docs.map(toStudySession);
  }

  async update(
    id: string,
    input: UpdateSessionInput & { efficiencyIndex?: number | null }
  ): Promise<StudySession | null> {
    const doc = await SessionModel.findByIdAndUpdate(id, input, { new: true });
    return doc ? toStudySession(doc) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await SessionModel.findByIdAndDelete(id);
    return result !== null;
  }
}
