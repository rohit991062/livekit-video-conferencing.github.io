import { useEffect, useState } from "react";
import { useLocalParticipant } from "@livekit/components-react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  ScreenShare,
  ScreenShareOff,
  X,
  HandMetal,
  Users,
  MessageCircle,
  MoreVertical,
} from "lucide-react";
import { useLocalParticipantReady } from "../../hooks/useLocalParticipantReady";

export default function BottomDock({ sidePanelOpen, onToggleSidePanel }) {
  const { localParticipant } = useLocalParticipant();
  const ready = useLocalParticipantReady();

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [screenOn, setScreenOn] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [showMore, setShowMore] = useState(false);

  // 🧠 Sync initial handRaised state from metadata
  useEffect(() => {
    if (localParticipant?.metadata) {
      try {
        const parsed = JSON.parse(localParticipant.metadata);
        if (typeof parsed.handRaised === "boolean") {
          setHandRaised(parsed.handRaised);
        }
      } catch (err) {
        console.warn("Failed to parse metadata:", err);
      }
    }
  }, [localParticipant?.metadata]);

  const updateMetadata = async (newState) => {
    try {
      const current = localParticipant.metadata
        ? JSON.parse(localParticipant.metadata)
        : {};
      const updated = {
        ...current,
        handRaised: newState,
      };
      await localParticipant.setMetadata(JSON.stringify(updated));
    } catch (err) {
      console.error("Failed to update metadata:", err);
    }
  };

  const toggleMic = async () => {
    try {
      await localParticipant.setMicrophoneEnabled(!micOn);
      setMicOn(!micOn);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleCam = async () => {
    try {
      await localParticipant.setCameraEnabled(!camOn);
      setCamOn(!camOn);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleScreen = async () => {
    try {
      await localParticipant.setScreenShareEnabled(!screenOn);
      setScreenOn(!screenOn);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleHandRaise = async () => {
    const newState = !handRaised;
    setHandRaised(newState);
    await updateMetadata(newState);
  };

  return (
    <div className="w-full py-4 flex justify-center relative z-40 bg-black/60 backdrop-blur-md sm:bg-black/10">
      <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
        <ControlButton
          onClick={toggleMic}
          active={micOn}
          label={micOn ? "Mute Mic" : "Unmute Mic"}
          icon={micOn ? <Mic size={20} /> : <MicOff size={20} />}
        />

        <ControlButton
          onClick={toggleCam}
          active={camOn}
          label={camOn ? "Stop Video" : "Start Video"}
          icon={camOn ? <Video size={20} /> : <VideoOff size={20} />}
        />

        <div className="hidden sm:flex gap-4">
          <ControlButton
            onClick={toggleScreen}
            active={screenOn}
            label={screenOn ? "Stop Sharing" : "Share Screen"}
            icon={screenOn ? <ScreenShare size={20} /> : <ScreenShareOff size={20} />}
          />

          <ControlButton
            onClick={toggleHandRaise}
            active={handRaised}
            disabled={!ready}
            label={handRaised ? "Lower Hand" : "Raise Hand"}
            icon={<HandMetal size={20} />}
          />

          <ControlButton
            onClick={onToggleSidePanel}
            active={sidePanelOpen}
            label={sidePanelOpen ? "Close Panel" : "Open Panel"}
            icon={sidePanelOpen ? <MessageCircle size={20} /> : <Users size={20} />}
          />
        </div>

        <div className="sm:hidden relative">
          <ControlButton
            onClick={() => setShowMore(!showMore)}
            active={showMore}
            label="More"
            icon={<MoreVertical size={20} />}
          />
          {showMore && (
            <div className="absolute bottom-full mb-2 right-0 flex flex-col gap-2 z-50">
              <ControlButton
                onClick={toggleScreen}
                active={screenOn}
                label={screenOn ? "Stop Sharing" : "Share Screen"}
                icon={screenOn ? <ScreenShare size={20} /> : <ScreenShareOff size={20} />}
              />
              <ControlButton
                onClick={toggleHandRaise}
                active={handRaised}
                disabled={!ready}
                label={handRaised ? "Lower Hand" : "Raise Hand"}
                icon={<HandMetal size={20} />}
              />
              <ControlButton
                onClick={onToggleSidePanel}
                active={sidePanelOpen}
                label={sidePanelOpen ? "Close Panel" : "Open Panel"}
                icon={sidePanelOpen ? <MessageCircle size={20} /> : <Users size={20} />}
              />
            </div>
          )}
        </div>

        <button
          onClick={() => window.location.reload()}
          className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-white shadow-md hover:bg-red-700 transition"
          title="Leave Class"
        >
          <X size={22} />
        </button>
      </div>
    </div>
  );
}

function ControlButton({ onClick, active, label, icon, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md transition
        ${active ? "bg-green-600" : "bg-gray-700"} 
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-600"}`}
      title={label}
    >
      {icon}
    </button>
  );
}
