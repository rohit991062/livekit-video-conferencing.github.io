import { useState } from "react";
import { auth } from "../../firebase";
import { getIdToken } from "firebase/auth";

export default function JoinClass({ onJoined }) {
  const [roomName, setRoomName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleJoin = async () => {
    if (!roomName) {
      setError("Please enter a room name.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const user = auth.currentUser;
      if (!user) throw new Error("You must be logged in to join a room.");

      const firebaseToken = await getIdToken(user, true);

      const res = await fetch("http://localhost:5000/api/classroom/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firebaseToken,
          roomName,
          identity: user.uid,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to join room");
      }

      const data = await res.json();
      onJoined({ roomName: data.roomName, token: data.token, url: data.url });
    } catch (err) {
      console.error("❌ Error joining room:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-3 text-purple-700">Join a Room</h2>
      <input
        type="text"
        placeholder="Room name"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
        className="border border-gray-300 p-2 rounded w-full mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
      <button
        onClick={handleJoin}
        disabled={loading}
        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded w-full disabled:opacity-50"
      >
        {loading ? "Joining..." : "Join Room"}
      </button>
      {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
    </div>
  );
}