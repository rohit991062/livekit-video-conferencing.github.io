// components/livekit/VideoGrid.jsx
import { useTracks, useParticipants } from "@livekit/components-react";
import { Track } from "livekit-client";
import { useState, useMemo } from "react";
import VideoTile from "./VideoTile";

export default function VideoGrid() {
  const tracks = useTracks([{ source: Track.Source.Camera }], {
    onlySubscribed: false,
  });
  const participants = useParticipants() || [];
  const [showAll, setShowAll] = useState(false);

  // group by participant
  const byParticipant = new Map();
  tracks.forEach((tr) => {
    const id = tr.participant?.sid || tr.participant?.identity || Math.random();
    if (!byParticipant.has(id) || (!!tr.publication?.track && !byParticipant.get(id)?.publication?.track)) {
      byParticipant.set(id, tr);
    }
  });

  const trackList = Array.from(byParticipant.values());

  // local + active speaker
  const localTrack = trackList.find((t) => t.participant?.isLocal);
  const activeSpeaker = useMemo(() => {
    let loudest = null;
    let max = 0;
    participants.forEach((p) => {
      if (p.audioLevel > max && !p.isLocal) {
        loudest = p;
        max = p.audioLevel;
      }
    });
    if (!loudest) return null;
    return trackList.find((t) => t.participant?.sid === loudest.sid);
  }, [participants, trackList]);

  let visibleTracks = [];
  if (localTrack) visibleTracks.push(localTrack);
  if (activeSpeaker && activeSpeaker !== localTrack) visibleTracks.push(activeSpeaker);
  if (visibleTracks.length < 2) {
    trackList.forEach((t) => {
      if (!visibleTracks.includes(t) && visibleTracks.length < 2) {
        visibleTracks.push(t);
      }
    });
  }

  const hiddenTracks = trackList.filter((t) => !visibleTracks.includes(t));

  return (
    <div className="flex-1 overflow-auto bg-[#071017] p-4">
      {trackList.length === 0 ? (
        <div className="p-8 text-center text-gray-400">Waiting for participants...</div>
      ) : (
        <div
          className={`grid gap-4 ${
            visibleTracks.length === 1 ? "grid-cols-1" : "grid-cols-2"
          } auto-rows-fr`}
        >
          {visibleTracks.map((t, i) => (
            <VideoTile
              key={`${t.participant?.sid || i}-${t.publication?.trackSid || i}`}
              trackRef={t}
              participant={t.participant}
            />
          ))}

          {/* “More” tile */}
          {hiddenTracks.length > 0 && !showAll && (
            <div
              onClick={() => setShowAll(true)}
              className="flex items-center justify-center bg-gray-800 rounded-xl text-white text-lg cursor-pointer hover:bg-gray-700 transition"
            >
              +{hiddenTracks.length} more
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {showAll && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#071017] p-6 rounded-xl max-w-6xl w-full h-[80vh] overflow-y-auto">
            <div className="flex justify-between mb-4">
              <h2 className="text-white text-lg font-bold">All Participants</h2>
              <button
                onClick={() => setShowAll(false)}
                className="text-white px-3 py-1 rounded bg-red-600 hover:bg-red-500"
              >
                Close
              </button>
            </div>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
              {trackList.map((t, i) => (
                <VideoTile
                  key={`${t.participant?.sid || i}-${t.publication?.trackSid || i}`}
                  trackRef={t}
                  participant={t.participant}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
