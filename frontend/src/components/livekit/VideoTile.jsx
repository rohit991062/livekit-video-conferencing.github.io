import { useEffect, useRef, useState } from "react";
import WhiteboardOverlay from "./WhiteboardOverlay";

export default function VideoTile({ trackRef, participant }) {
  const videoRef = useRef(null);
  const [showWhiteboard, setShowWhiteboard] = useState(false);

  const track = trackRef?.publication?.track;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !track) return;

    try {
      // safe attach
      track.attach(el);
    } catch (err) {
      console.warn("Attach failed:", err);
    }

    return () => {
      try {
        track.detach(el);
      } catch (err) {
        console.warn("Detach cleanup failed:", err);
      }
    };
  }, [trackRef?.publication?.trackSid, track]);

  // display name
  let displayName = participant?.identity || "Guest";
  try {
    let meta = participant?.metadata;
    if (typeof meta === "string") meta = JSON.parse(meta);
    if (meta?.displayName) displayName = meta.displayName;
  } catch {}

  // speaking indicator
  const speakingClass = participant?.isSpeaking
    ? "ring-4 ring-green-400 shadow-lg shadow-green-500/50"
    : "ring-1 ring-gray-700";

  return (
    <div
      className={`relative w-full h-full bg-black rounded-xl overflow-hidden ${speakingClass}`}
      aria-label={displayName}
    >
      {track ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={participant?.isLocal}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-800">
          <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center text-white text-2xl font-bold">
            {displayName.charAt(0).toUpperCase()}
          </div>
        </div>
      )}

      {/* display name */}
      <div className="absolute left-3 bottom-3 px-2 py-1 rounded bg-black/70 text-white text-sm max-w-[90%] truncate">
        {displayName}
      </div>

      {/* Whiteboard toggle (only for local participant) */}
      {participant?.isLocal && (
        <button
          onClick={() => setShowWhiteboard(true)}
          className="absolute top-3 right-3 bg-white/80 hover:bg-white text-black text-xs px-3 py-1 rounded shadow"
        >
          Whiteboard
        </button>
      )}

      {showWhiteboard && (
        <WhiteboardOverlay
          onClose={() => setShowWhiteboard(false)}
          previewTrack={track} // pass the actual video track here
        />
      )}
    </div>
  );
}
