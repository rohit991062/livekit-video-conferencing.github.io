import cron from "node-cron";
import { db } from "../config/firebaseAdmin.js";

export function startCleanupJob() {
  cron.schedule("*/5 * * * *", async () => {
    try {
      const now = new Date();

      const expiredRooms = await db.collection("sessions").where("expiresAt", "<", now).get();
      const batch = db.batch();

      expiredRooms.forEach((doc) => batch.delete(doc.ref));

      if (!expiredRooms.empty) {
        await batch.commit();
        console.log("🧹 Cleanup job executed successfully");
      }
    } catch (err) {
      console.error("Cleanup error:", err);
    }
  });
}
