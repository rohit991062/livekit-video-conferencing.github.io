import { useState } from "react";
import ParticipantList from "./ParticipantList";
import ChatPanel from "./ChatPanel";

export default function SidePanel() {
  const [activeTab, setActiveTab] = useState("participants");

  const tabClass = (tab) =>
    `flex-1 text-center py-2 text-sm font-medium cursor-pointer border-b-2 transition-colors ${
      activeTab === tab
        ? "border-blue-500 text-blue-600"
        : "border-transparent text-gray-500 hover:text-gray-700"
    }`;

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 sticky top-0 bg-white z-10">
        <div
          className={tabClass("participants")}
          onClick={() => setActiveTab("participants")}
        >
          Participants
        </div>
        <div
          className={tabClass("chat")}
          onClick={() => setActiveTab("chat")}
        >
          Chat
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "participants" ? <ParticipantList /> : <ChatPanel />}
      </div>
    </div>
  );
}
