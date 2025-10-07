import { AccessToken } from "livekit-server-sdk";
import { LIVEKIT_API_KEY, LIVEKIT_API_SECRET } from "../config/livekitenv.js";

export async function generateLiveKitToken({ roomName, identity, metadata = {}, permissions = {} }) {
  const token = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
    identity,
    metadata: JSON.stringify(metadata),
  });

  token.addGrant({
    roomJoin: true,
    room: roomName,
    canPublish: permissions.canPublish ?? true,
    canSubscribe: permissions.canSubscribe ?? true,
    canPublishData: permissions.canPublishData ?? true,
  });

  return await token.toJwt(); // ✅ now returns a string, not a Promise
}
