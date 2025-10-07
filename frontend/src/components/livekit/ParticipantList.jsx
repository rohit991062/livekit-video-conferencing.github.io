/* eslint-disable */
import { useParticipants } from "@livekit/components-react";

export default function ParticipantList() {
  const participants = useParticipants() || [];

  return (
    <div className="w-64 bg-white shadow-lg p-4 overflow-y-auto">
      <h3 className="font-bold text-gray-500 mb-2">Participants</h3>
      {participants.length === 0 ? (
        <p className="text-gray-500 text-sm">No participants yet.</p>
      ) : (
        participants.map((p) => {
          let displayName = p.identity; // fallback
          let metadataDebug = p.metadata;

          try {
            if (p.metadata) {
              // Handle double-encoded metadata
              let meta = p.metadata;
              if (typeof meta === "string") {
                meta = JSON.parse(meta); // first parse
                if (typeof meta === "string") {
                  meta = JSON.parse(meta); // second parse
                }
              }

              if (meta.displayName && typeof meta.displayName === "string") {
                displayName = meta.displayName;
              } else if (meta.name && typeof meta.name === "string") {
                displayName = meta.name;
              }
            }
          } catch (err) {
            console.warn("Invalid metadata for participant:", metadataDebug);
          }

          console.log("Participant:", {
            identity: p.identity,
            metadata: metadataDebug,
            resolvedName: displayName,
          });

          return (
            <div
              key={p.identity}
              className="flex justify-between items-center mb-2"
            >
              <span className="font-medium text-gray-500 truncate max-w-[140px]">
                {displayName}
              </span>
              <span className="text-sm text-gray-500">
                {p.isSpeaking ? "🎤 Speaking" : ""}
              </span>
            </div>
          );
        })
      )}
    </div>
  );
}
