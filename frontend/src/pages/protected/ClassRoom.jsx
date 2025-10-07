import { useState } from "react";
import CreateClass from "../../components/livekit/CreateClass";
import JoinClass from "../../components/livekit/JoinClass";
import LiveClassRoom from "./LiveClassRoom";

export default function VideoConference() {
  const [session, setSession] = useState(null);

  if (session) {
    return (
      <LiveClassRoom
        roomName={session.roomName}
        token={session.token}
        serverUrl={session.url}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl bg-white text-gray-800 rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6">📹 Start a Video Conference</h1>
        <p className="text-center text-gray-600 mb-8">
          Create a new room or join an existing one to begin your live session.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-4 shadow hover:shadow-md transition">
            <CreateClass onRoomCreated={setSession} />
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow hover:shadow-md transition">
            <JoinClass onJoined={setSession} />
          </div>
        </div>
      </div>
    </div>
  );
}