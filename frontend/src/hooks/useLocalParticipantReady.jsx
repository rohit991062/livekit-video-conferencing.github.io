import { useEffect, useState } from "react";
import { useRoomContext } from "@livekit/components-react";

/**
 * Hook that tells you when the local participant is fully connected
 * and ready to interact (e.g. update metadata, share tracks).
 */
export function useLocalParticipantReady() {
  const room = useRoomContext();
  const [ready, setReady] = useState(false);
  const [localParticipant, setLocalParticipant] = useState(null);

  useEffect(() => {
    if (!room) return;

    const checkReady = () => {
      const lp = room.localParticipant;
      if (room.connected && lp) {
        setLocalParticipant(lp);
        setReady(true);
      }
    };

    checkReady();

    room.on("participantConnected", checkReady);
    room.on("roomConnected", checkReady);

    return () => {
      room.off("participantConnected", checkReady);
      room.off("roomConnected", checkReady);
    };
  }, [room]);

  return { ready, localParticipant };
}
