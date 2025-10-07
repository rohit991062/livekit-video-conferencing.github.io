// VideoCard.jsx
import React from "react";

const VideoCard = ({ thumbnail, title, duration }) => {
  return (
    <div className="relative group w-64">
      {/* Video Thumbnail */}
      <img
        src={thumbnail}
        alt={title}
        className="w-full rounded-lg shadow-lg"
      />

      {/* Hover Info Box */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-10 hidden group-hover:flex flex-col items-center transition-opacity duration-300 ease-in-out">
        
        {/* Triangle Pointer */}
        <div className="w-0 h-0 border-x-8 border-x-transparent border-b-8 border-b-gray-800"></div>
        
        {/* Tooltip Content */}
        <div className="bg-gray-800 text-white text-sm p-3 rounded-lg shadow-lg w-52 text-center">
          <p className="font-semibold">{title}</p>
          <p className="text-xs text-gray-300 mt-1">Duration: {duration}</p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
