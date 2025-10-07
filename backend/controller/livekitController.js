import dotenv from "dotenv";
import { admin } from "../config/firebaseAdmin.js"; 
import { createRoom, listRooms, deleteRoom } from "../services/livekitService.js";
import { generateLiveKitToken } from "../utils/livekit.js";
import { createSession, getSessionByRoomName, deleteSession } from "../services/sessionService.js";

dotenv.config();

const auth = admin.auth();

/**
 * Extract Firebase token from headers or body
 */
function extractFirebaseToken(req) {
  if (req.headers.authorization) {
    return req.headers.authorization.split(" ")[1];
  }
  if (req.body.firebaseToken) {
    return req.body.firebaseToken;
  }
  return null;
}

/**
 * Create a new LiveKit room
 */
export async function createRoomController(req, res) {
  try {
    const { roomName, identity } = req.body;
    const firebaseToken = extractFirebaseToken(req);

    if (!firebaseToken) {
      return res.status(400).json({ error: "Missing Firebase token" });
    }
    if (!roomName) {
      return res.status(400).json({ error: "Missing room name" });
    }

    // Verify Firebase user
    let decoded;
    let userRecord
    try {
      decoded = await auth.verifyIdToken(firebaseToken);
      userRecord = await auth.getUser(decoded.uid);
    } catch (err) {
      return res.status(401).json({ error: "Invalid Firebase token" });
    }

    // Create LiveKit room
    const room = await createRoom({
      name: roomName,
      emptyTimeout: 60 * 5,
      maxParticipants: 50,
    });

    // Generate LiveKit token
    const token = await generateLiveKitToken({
  roomName,
  identity: identity || decoded.uid,
  metadata: JSON.stringify({
    firebaseUid: decoded.uid,
    displayName: userRecord.displayName || userRecord.email || "Anonymous",
    handRaised: false, // default state
    role: "participant", // optional: helps with permissions
    avatarUrl: userRecord.photoURL || null, // optional: for UI display
  }),
});



    // Save session
    await createSession({
      roomName,
      hostId: decoded.uid,
      token,
    });

    res.json({ roomName, token, url: process.env.LIVEKIT_URL });
  } catch (err) {
    res.status(500).json({ error: "Failed to create room", details: err.message });
  }
}

/**
 * Join an existing LiveKit room
 */
export async function joinRoomController(req, res) {
  try {
    const { roomName, identity } = req.body;
    const firebaseToken = extractFirebaseToken(req);

    if (!firebaseToken || !roomName) {
      return res.status(400).json({ error: "Missing Firebase token or roomName" });
    }

    // Verify Firebase user and fetch full profile
    let decoded, userRecord;
    try {
      decoded = await auth.verifyIdToken(firebaseToken);
      userRecord = await auth.getUser(decoded.uid); // ✅ fetch live profile
    } catch {
      return res.status(401).json({ error: "Invalid Firebase token" });
    }

    // Check Firestore session
    const session = await getSessionByRoomName(roomName);
    if (!session) {
      return res.status(404).json({ error: "Room not found or inactive" });
    }

    // Check LiveKit active rooms
    const rooms = await listRooms();
    if (!rooms.some(r => r.name === roomName)) {
      return res.status(404).json({ error: "Room not active in LiveKit" });
    }

    // Generate token for participant
    const token = await generateLiveKitToken({
  roomName,
  identity: identity || decoded.uid,
  metadata: JSON.stringify({
    firebaseUid: decoded.uid,
    displayName: userRecord.displayName || userRecord.email || "Anonymous", // ✅ live profile
    avatarUrl: userRecord.photoURL || null, // optional: for UI display
    handRaised: false, // default state
    role: "participant", // optional: useful for role-based UI or permissions
    joinedAt: Date.now(), // optional: for sorting or session tracking
  }),
  permissions: {
    canPublish: true,
    canSubscribe: true,
    canPublishData: true,
  },
});


    res.json({ roomName, token, url: process.env.LIVEKIT_URL });
  } catch (err) {
    res.status(500).json({ error: "Failed to join room" });
  }
}


/**
 * End a LiveKit room (host only)
 */
export async function endRoomController(req, res) {
  try {
    const { roomName } = req.body;
    const firebaseToken = extractFirebaseToken(req);

    if (!firebaseToken || !roomName) {
      return res.status(400).json({ error: "Missing Firebase token or roomName" });
    }

    // Verify Firebase user
    let decoded;
    try {
      decoded = await auth.verifyIdToken(firebaseToken);
    } catch {
      return res.status(401).json({ error: "Invalid Firebase token" });
    }

    // Get session
    const session = await getSessionByRoomName(roomName);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }

    // Ensure only host can end room
    if (session.hostId !== decoded.uid) {
      return res.status(403).json({ error: "Only the host can end this room" });
    }

    // Delete room in LiveKit + Firestore
    await deleteRoom(roomName);
    await deleteSession(roomName);

    res.json({ success: true, message: "Room ended successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to end room" });
  }
}
