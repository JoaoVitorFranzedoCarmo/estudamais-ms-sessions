import { HttpError } from "../../shared/middleware/errorHandler";
import { calculateEfficiencyIndex } from "./sessions.domain";
import { ISessionRepository } from "./sessions.repository";
import { CreateSessionInput, StudySession, UpdateSessionInput } from "./sessions.types";

export class SessionService {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  async createSession(input: CreateSessionInput): Promise<StudySession> {
    const efficiencyIndex = calculateEfficiencyIndex(input.score, input.durationMinutes);
    return this.sessionRepository.create({ ...input, efficiencyIndex });
  }

  async listSessionsByUser(userId: string): Promise<StudySession[]> {
    return this.sessionRepository.findByUserId(userId);
  }

  async getSessionById(id: string): Promise<StudySession> {
    const session = await this.sessionRepository.findById(id);

    if (!session) {
      throw new HttpError(404, "Sessao nao encontrada");
    }

    return session;
  }

  async updateSession(id: string, input: UpdateSessionInput): Promise<StudySession> {
    const existing = await this.sessionRepository.findById(id);

    if (!existing) {
      throw new HttpError(404, "Sessao nao encontrada");
    }

    const durationMinutes = input.durationMinutes ?? existing.durationMinutes;
    const score = input.score !== undefined ? input.score : existing.score;
    const efficiencyIndex = calculateEfficiencyIndex(score, durationMinutes);

    const updated = await this.sessionRepository.update(id, { ...input, efficiencyIndex });

    if (!updated) {
      throw new HttpError(404, "Sessao nao encontrada");
    }

    return updated;
  }

  async deleteSession(id: string): Promise<void> {
    const deleted = await this.sessionRepository.delete(id);

    if (!deleted) {
      throw new HttpError(404, "Sessao nao encontrada");
    }
  }
}
