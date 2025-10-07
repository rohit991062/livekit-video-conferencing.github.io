// frontend/src/components/protected/LiveKitRoom.jsx
/* eslint-disable  */
import React, { useEffect, useRef, useState } from "react";
import { connect, createLocalVideoTrack, createLocalAudioTrack } from "livekit-client";
import api from "../lib/api";

export default function LiveKitRoom({ sessionId }) {
  const localRef = useRef(null);
  const remoteRef = useRef(null);
  const roomRef = useRef(null);
  const [status, setStatus] = useState("connecting");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await api.get(`/sessions/${sessionId}/token`);
        const token = data.token;
        const url = data.url || import.meta.env.VITE_LIVEKIT_URL;
        const room = await connect(url, token);
        roomRef.current = room;
        setStatus("connected");

        const videoTrack = await createLocalVideoTrack();
        await room.localParticipant.publishTrack(videoTrack);
        if (localRef.current) {
          const el = videoTrack.attach();
          localRef.current.innerHTML = "";
          localRef.current.appendChild(el);
        }

        function attachTrack(track) {
          const el = track.attach();
          remoteRef.current.appendChild(el);
        }

        room.on("participantConnected", participant => {
          participant.tracks.forEach(pub => {
            if (pub.isSubscribed) attachTrack(pub.track);
            pub.on("subscribed", (t) => attachTrack(t));
          });
          participant.on("trackPublished", (pub) => {
            pub.on("subscribed", (t) => attachTrack(t));
          });
        });

      } catch (err) {
        console.error(err);
        setStatus("error");
      }
    })();

    return () => {
      mounted = false;
      (async () => {
        if (roomRef.current) {
          await roomRef.current.disconnect();
          roomRef.current = null;
        }
      })();
    };
  }, [sessionId]);

  return (
    <div>
      <h3>Live Session ({status})</h3>
      <div className="grid grid-cols-2 gap-4">
        <div ref={localRef} className="bg-black h-64" />
        <div ref={remoteRef} className="bg-gray-200 h-64 overflow-auto" />
      </div>
    </div>
  );
}
