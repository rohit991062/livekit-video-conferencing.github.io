// backend/routes/admin.js
import express from "express";
import verify from "../middleware/verifyFirebaseToken.js";
import requireAdmin from "../middleware/requireAdmin.js";
import { db, auth } from "../config/firebaseAdmin.js";

const router = express.Router();

router.get("/mentor-applications", verify, requireAdmin, async (req, res) => {
  const snap = await db.collection("mentorApplications").orderBy("createdAt", "desc").get();
  res.json({ items: snap.docs.map(d => ({ id: d.id, ...d.data() })) });
});

router.post("/mentor-applications/:id/approve", verify, requireAdmin, async (req, res) => {
  const id = req.params.id;
  const snap = await db.collection("mentorApplications").doc(id).get();
  if (!snap.exists) return res.status(404).json({ error: "not found" });
  const app = snap.data();
  await db.collection("users").doc(app.uid).set({ role: "mentor" }, { merge: true });
  await auth.setCustomUserClaims(app.uid, { role: "mentor" });
  await db.collection("mentorApplications").doc(id).update({ status: "approved", reviewedAt: new Date(), reviewedBy: req.user.uid });
  res.json({ ok: true });
});

router.post("/mentor-applications/:id/reject", verify, requireAdmin, async (req, res) => {
  const id = req.params.id;
  await db.collection("mentorApplications").doc(id).update({ status: "rejected", reviewedAt: new Date(), reviewedBy: req.user.uid, reason: req.body.reason || "" });
  res.json({ ok: true });
});

export default router;
