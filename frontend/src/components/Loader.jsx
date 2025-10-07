import React from "react";

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-full animate-spin border-4 border-t-[#1f3554] border-gray-200"></div>
      <div className="text-gray-600 text-sm">Loading...</div>
    </div>
  </div>
);

export default Loader;
