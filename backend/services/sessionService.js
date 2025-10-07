import { db } from "../config/firebaseAdmin.js"; // ✅ use firebase-admin
import { FieldValue } from "firebase-admin/firestore";

const sessionsRef = db.collection("sessions");

/**
 * Create a session entry in Firestore
 */
export async function createSession({ roomName, hostId, token }) {
  if (!roomName || typeof roomName !== "string") {
    throw new Error("Invalid roomName: must be a non-empty string");
  }
  if (!hostId || typeof hostId !== "string") {
    throw new Error("Invalid hostId: must be a non-empty string");
  }
  if (!token || typeof token !== "string") {
    throw new Error("Invalid token: must be a JWT string");
  }

  const session = {
    roomName,
    hostId,
    token,
    createdAt: FieldValue.serverTimestamp(),
  };

  const docRef = await sessionsRef.add(session);
  return { id: docRef.id, ...session };
}

/**
 * Get session by roomName
 */
export async function getSessionByRoomName(roomName) {
  const snap = await sessionsRef.where("roomName", "==", roomName).limit(1).get();
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
}

/**
 * Delete a session by roomName
 */
export async function deleteSession(roomName) {
  const snap = await sessionsRef.where("roomName", "==", roomName).limit(1).get();
  if (snap.empty) return false;

  await sessionsRef.doc(snap.docs[0].id).delete();
  return true;
}


export async function endSession(roomName) {
  await sessionsRef.doc(roomName).delete();
}
