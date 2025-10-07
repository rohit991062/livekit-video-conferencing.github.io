import { useState } from "react";
import { useLocalParticipant, useParticipants } from "@livekit/components-react";

function getDisplayName(participant) {
  let displayName = participant.identity; // fallback
  try {
    if (participant.metadata) {
      let meta = participant.metadata;
      if (typeof meta === "string") {
        meta = JSON.parse(meta);
        if (typeof meta === "string") {
          meta = JSON.parse(meta);
        }
      }
      if (meta.displayName && typeof meta.displayName === "string") {
        displayName = meta.displayName;
      } else if (meta.name && typeof meta.name === "string") {
        displayName = meta.name;
      }
    }
  } catch (err) {
    console.warn("Invalid metadata for participant:", participant.metadata);
  }
  return displayName;
}

export default function ChatPanel() {
  const { localParticipant } = useLocalParticipant();
  const participants = useParticipants();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const senderName = getDisplayName(localParticipant);

    const newMessage = {
      senderId: localParticipant.identity,
      senderName,
      text: input,
    };

    setMessages([...messages, newMessage]);
    setInput("");
  };

  const resolveName = (msg) => {
    if (msg.senderId === localParticipant.identity) return "You";
    return msg.senderName || msg.senderId;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-sm flex items-center gap-1">
            💬 No messages yet
          </p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col max-w-[80%] ${
                msg.senderId === localParticipant.identity ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              <span className="text-xs text-gray-500 mb-1">{resolveName(msg)}</span>
              <div
                className={`p-2 rounded-lg ${
                  msg.senderId === localParticipant.identity
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <div className="border-t p-2 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg px-3 py-2 text-black text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
