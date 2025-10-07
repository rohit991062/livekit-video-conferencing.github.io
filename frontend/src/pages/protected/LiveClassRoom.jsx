import { useState } from "react";
import PermissionModal from "../../components/livekit/PermissionModal";
import RoomLayout from "../../components/livekit/RoomLayout";

export default function LiveClassRoom({ roomName, token, serverUrl }) {
  const [hasPermission, setHasPermission] = useState(false);

  const requestPermissions = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setHasPermission(true);
    } catch (err) {
      console.error("Permission denied:", err);
      alert("Camera & microphone are required to join the classroom.");
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">

      {!hasPermission && <PermissionModal onAllow={requestPermissions} />}

      {hasPermission && (
        <RoomLayout roomName={roomName} token={token} serverUrl={serverUrl} />
      )}
    </div>
  );
}
