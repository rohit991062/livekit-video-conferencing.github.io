import express from "express";
import { db } from "../config/firebaseAdmin.js";

const router = express.Router();

// Register user device
router.post("/register", async (req, res) => {
  try {
    const { userId, deviceInfo } = req.body;
    await db.collection("devices").add({
      userId,
      deviceInfo,
      createdAt: new Date(),
    });
    res.status(201).json({ message: "Device registered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
