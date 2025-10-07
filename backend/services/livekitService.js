import { RoomServiceClient } from "livekit-server-sdk";
import { LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET } from "../config/livekitenv.js";

const roomService = new RoomServiceClient(
  LIVEKIT_URL,
  LIVEKIT_API_KEY,
  LIVEKIT_API_SECRET
);

export async function createRoom(options) {
  return roomService.createRoom({
    name: options.name,
    emptyTimeout: options.emptyTimeout ?? 300,
    maxParticipants: options.maxParticipants ?? 50,
  });
}

export async function listRooms() {
  return roomService.listRooms();
}

export async function deleteRoom(roomName) {
  return roomService.deleteRoom(roomName);
}

export async function removeParticipant(roomName, identity) {
  return roomService.removeParticipant(roomName, identity);
}
