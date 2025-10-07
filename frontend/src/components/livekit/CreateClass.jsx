import { useState } from "react";
import { auth } from "../../firebase";
import { getIdToken } from "firebase/auth";
import axios from "axios";

export default function CreateClass({ onRoomCreated }) {
  const [roomName, setRoomName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async () => {
    setLoading(true);
    setError("");

    try {
      const user = auth.currentUser;
      if (!user) throw new Error("You must be logged in to create a room.");

      const token = await getIdToken(user, true);

      const res = await axios.post(
        "http://localhost:5000/api/classroom/create",
        { roomName, identity: user.uid },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onRoomCreated(res.data); // { token, roomName, url }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Failed to create room");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-3 text-indigo-700">Create a Room</h2>
      <input
        type="text"
        placeholder="Room name"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
        className="border border-gray-300 p-2 rounded w-full mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        onClick={handleCreate}
        disabled={loading || !roomName}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded w-full disabled:opacity-50"
      >
        {loading ? "Creating..." : "Create Room"}
      </button>
      {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
    </div>
  );
}