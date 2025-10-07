import { useEffect, useState } from "react";

export default function TopBar({ roomName }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = (d) =>
      d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setTime(fmt(new Date()));
    const t = setInterval(() => setTime(fmt(new Date())), 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="w-full bg-black text-white px-4 py-2 flex items-center justify-between shadow-sm">
      {/* Left icons */}
      <div className="flex items-center gap-2 sm:gap-3">
        {["🎙", "🎥", "🖥"].map((icon, i) => (
          <div
            key={i}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-lg"
          >
            {icon}
          </div>
        ))}
      </div>

      {/* Center meeting id + time */}
      <div className="flex-1 flex flex-col items-center text-center">
        <div className="text-xs text-gray-400 tracking-wide">Meeting ID: 123 439 789</div>
        <div className="font-semibold text-base sm:text-lg">
          {time} · Room: {roomName}
        </div>
      </div>

      {/* Right: End */}
      <div>
        <button
          onClick={() => window.location.reload()}
          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
        >
          End
        </button>
      </div>
    </div>
  );
}
