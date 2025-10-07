// server.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import admin from "firebase-admin";
import classRoomRoutes from "./routes/classRoom.js"; // ✅ import routesnp

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN, credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(rateLimit({ windowMs: 60_000, max: 100 }));

// 🔹 Simple health check
app.get("/", (req, res) => res.json({ ok: true }));

// ✅ Mount LiveKit classroom routes
app.use("/api/classroom", classRoomRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
