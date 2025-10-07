import express from "express";
import { db, admin } from "../config/firebaseAdmin.js";
import verify from "../middleware/authMiddleware.js";

const router = express.Router();

// Create or update profile
router.post("/profile", verify, async (req, res) => {
  const uid = req.user.uid;
  const { username, bio } = req.body;
  try {
    await db.collection("users").doc(uid).set({
      username,
      bio: bio || "",
      updatedAt: new Date(),
    }, { merge: true });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update profile" });
  }
});

export default router;
