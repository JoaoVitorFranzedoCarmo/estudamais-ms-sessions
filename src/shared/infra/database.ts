import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI ?? "mongodb://localhost:27017/estudamais_sessions";

export async function connectDatabase(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
  console.log("Conectado ao MongoDB");
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
