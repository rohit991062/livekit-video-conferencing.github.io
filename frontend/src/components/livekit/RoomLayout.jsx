import { useState } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
} from "@livekit/components-react";
import TopBar from "./TopBar";
import VideoGrid from "./VideoGrid";
import BottomDock from "./BottomDock";
import SidePanel from "./SidePanel";

export default function RoomLayout({ roomName, token, serverUrl }) {
  const [sidePanelOpen, setSidePanelOpen] = useState(false);

  if (!token || !serverUrl) {
    return (
      <div className="flex items-center justify-center h-full text-red-500">
        Missing LiveKit connection details
      </div>
    );
  }

  return (
    <LiveKitRoom
      serverUrl={serverUrl}
      token={token}
      connect
      video
      audio
      className="flex flex-col h-screen bg-gray-950 text-white relative"
    >
      <RoomAudioRenderer />

      {/* Header */}
      <TopBar roomName={roomName} />

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden relative">
        <VideoGrid />

        {/* Floating Side Panel */}
        {sidePanelOpen && (
          <div className="absolute top-0 right-0 h-full w-72 bg-white border-l border-gray-300 shadow-lg z-30">
            <SidePanel />
          </div>
        )}
      </div>

      {/* Controls */}
      <BottomDock
        sidePanelOpen={sidePanelOpen}
        onToggleSidePanel={() => setSidePanelOpen((prev) => !prev)}
      />
    </LiveKitRoom>
  );
}
