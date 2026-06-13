import { Router } from "express";
import { MongoSessionRepository } from "./sessions.repository";
import { createSessionSchema, listSessionsQuerySchema, updateSessionSchema } from "./sessions.schema";
import { SessionService } from "./sessions.service";

export const sessionsRouter = Router();

const sessionService = new SessionService(new MongoSessionRepository());

sessionsRouter.post("/", async (req, res, next) => {
  try {
    const input = createSessionSchema.parse(req.body);
    const session = await sessionService.createSession(input);
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
});

sessionsRouter.get("/", async (req, res, next) => {
  try {
    const { userId } = listSessionsQuerySchema.parse(req.query);
    const sessions = await sessionService.listSessionsByUser(userId);
    res.status(200).json(sessions);
  } catch (error) {
    next(error);
  }
});

sessionsRouter.get("/:id", async (req, res, next) => {
  try {
    const session = await sessionService.getSessionById(req.params.id);
    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
});

sessionsRouter.patch("/:id", async (req, res, next) => {
  try {
    const input = updateSessionSchema.parse(req.body);
    const session = await sessionService.updateSession(req.params.id, input);
    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
});

sessionsRouter.delete("/:id", async (req, res, next) => {
  try {
    await sessionService.deleteSession(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});
