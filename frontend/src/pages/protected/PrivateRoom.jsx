// frontend/src/pages/PrivateRoom.jsx
import { useState, useEffect } from "react";
import api from "../lib/api";

export default function PrivateRoom(){
  const [rooms, setRooms] = useState([]);
  const [ttl, setTtl] = useState(60);
  const [created, setCreated] = useState(null);

  async function createRoom(){
    const { data } = await api.post("/community/private/create", { ttlMinutes: ttl });
    setCreated(data.id);
    fetchRooms();
  }
  async function join(id){
    await api.post(`/community/private/${id}/join`);
    fetchRooms();
  }
  async function fetchRooms(){
    const { data } = await api.get("/community/private/mine");
    setRooms(data.items || []);
  }

  useEffect(()=>{ fetchRooms(); }, []);

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-xl mb-3">Private Rooms</h2>
      <div className="mb-3 flex gap-2">
        <input type="number" value={ttl} onChange={e=>setTtl(e.target.value)} className="border p-2 w-32" />
        <button onClick={createRoom} className="bg-green-600 text-white px-4">Create Room</button>
      </div>
      {created && <div className="mb-2">Created ID: {created}</div>}
      <div className="space-y-2">
        {rooms.map(r => (
          <div key={r.id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-500">Created by {r.creatorUid}</div>
              <div>Participants: {r.participants?.length || 0}</div>
              <div className="text-xs text-gray-400">Expires: {r.expiresAt?.toDate?.()?.toLocaleString?.() || new Date(r.expiresAt).toLocaleString()}</div>
            </div>
            { (!r.participants?.includes?.(window?.firebaseUser?.uid)) && (r.participants?.length < 2) && (
              <button onClick={()=>join(r.id)} className="bg-indigo-600 text-white px-3 py-1 rounded">Join</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
